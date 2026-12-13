/**
 * Dynamic Open Graph SVG card generator for Vercel / Netlify Edge deployment.
 * Usage: /api/og?title=Penjaga+Kaset+Hujan&archetype=Pengarsip+Waktu&rarity=3.2
 */

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default function handler(
  req: { url?: string },
  res: {
    setHeader: (name: string, value: string) => void;
    status: (code: number) => { send: (body: string) => void };
  }
) {
  const url = new URL(req.url ?? '/', 'https://itslife.vercel.app');
  const title = escapeXml(
    (url.searchParams.get('title') || 'ItsLife').slice(0, 48)
  );
  const archetype = escapeXml(
    (
      url.searchParams.get('archetype') ||
      'Hidup cuma sekali — kecuali di sini.'
    ).slice(0, 64)
  );
  const rarity = escapeXml(
    (url.searchParams.get('rarity') || '').slice(0, 12)
  );

  const badge = rarity
    ? `<rect x="96" y="444" width="356" height="44" rx="22" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
       <text x="122" y="472" fill="#B45309" font-family="monospace" font-weight="700" font-size="17">UNLOCKED BY ${rarity}% OF PLAYERS</text>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
    <defs>
      <radialGradient id="g1" cx="18%" cy="20%" r="50%">
        <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="g2" cx="84%" cy="80%" r="50%">
        <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="#FAF8F5"/>
    <rect width="1200" height="630" fill="url(#g1)"/>
    <rect width="1200" height="630" fill="url(#g2)"/>
    <rect x="44" y="44" width="1112" height="542" rx="32" fill="#FFFFFF" fill-opacity="0.92" stroke="#E8E4DC" stroke-width="2"/>
    <text x="96" y="130" fill="#FF6B6B" font-family="system-ui, sans-serif" font-weight="800" font-size="22" letter-spacing="3">ITSLIFE // INTERACTIVE LIFE STORY</text>
    <text x="96" y="286" fill="#18181B" font-family="system-ui, sans-serif" font-weight="800" font-size="78">${title}</text>
    <text x="96" y="358" fill="#52525B" font-family="system-ui, sans-serif" font-weight="500" font-size="32">${archetype}</text>
    ${badge}
  </svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.status(200).send(svg);
}
