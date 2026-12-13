import type { IncomingMessage, ServerResponse } from 'node:http';

const ALLOWED_RPCS = new Set([
  'register_player_account',
  'login_player_account',
  'get_player_account_session',
  'sync_player_account_save',
  'logout_player_account',
]);

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

function sendJson(res: VercelLikeResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelLikeRequest): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string' && req.body.trim().length > 0) {
    try {
      const parsed = JSON.parse(req.body);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const MAX_BYTES = 2_000_000;

    req.on('data', (chunk: Buffer | string) => {
      const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
      totalBytes += buf.length;
      if (totalBytes <= MAX_BYTES) {
        chunks.push(buf);
      }
    });
    req.on('end', () => {
      if (totalBytes === 0 || totalBytes > MAX_BYTES) {
        resolve(null);
        return;
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          resolve(parsed as Record<string, unknown>);
        } else {
          resolve(null);
        }
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

/**
 * Same-origin Vercel Serverless Proxy for ItsLife Username & Password Account RPCs.
 * Routes auth & cloud-save calls server-to-server from Vercel to Supabase so players on
 * networks/ISPs/browsers that block direct *.supabase.co calls still get 100% cross-device Cloud Sync.
 */
export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  const supabaseUrl = (
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ''
  ).replace(/\/+$/, '');
  const supabaseKey =
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    '';

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      service: 'itslife-account-proxy',
      configured: Boolean(supabaseUrl && supabaseKey),
    });
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED' });
    return;
  }

  if (!supabaseUrl || !supabaseKey) {
    sendJson(res, 503, { ok: false, code: 'CLOUD_NOT_CONFIGURED' });
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    sendJson(res, 400, { ok: false, code: 'INVALID_BODY' });
    return;
  }

  const rpc = typeof body.rpc === 'string' ? body.rpc : '';
  const params =
    body.params && typeof body.params === 'object' && !Array.isArray(body.params)
      ? body.params
      : {};

  if (!ALLOWED_RPCS.has(rpc)) {
    sendJson(res, 400, { ok: false, code: 'DISALLOWED_RPC' });
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);

  try {
    const upstream = await fetch(`${supabaseUrl}/rest/v1/rpc/${rpc}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify(params),
      signal: controller.signal,
    });

    const text = await upstream.text();
    let rpcData: unknown = null;
    try {
      rpcData = text ? JSON.parse(text) : null;
    } catch {
      rpcData = null;
    }

    if (!upstream.ok) {
      sendJson(res, 502, {
        ok: false,
        code: 'UPSTREAM_ERROR',
        status: upstream.status,
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      rpcData,
    });
  } catch {
    sendJson(res, 502, { ok: false, code: 'UPSTREAM_UNREACHABLE' });
  } finally {
    clearTimeout(timer);
  }
}
