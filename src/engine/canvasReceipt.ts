import {
  ActiveRunState,
  Atmosphere,
  EndingDefinition,
  Language,
  Scenario,
  STAT_KEYS,
} from '@/types/story';
import { pickText } from '@/engine/narrativeEngine';
import { STAT_META } from '@/i18n/uiStrings';
import { MAIN_KEEPSAKES } from '@/data/keepsakes';

const MOOD_THEMES: Record<
  Atmosphere,
  { accent: string; softBg: string; border: string; glowA: string; glowB: string }
> = {
  amber: {
    accent: '#D97706',
    softBg: '#FFFBEB',
    border: '#FDE68A',
    glowA: 'rgba(253, 230, 138, 0.58)',
    glowB: 'rgba(254, 205, 211, 0.42)',
  },
  crimson: {
    accent: '#E11D48',
    softBg: '#FFF1F2',
    border: '#FECDD3',
    glowA: 'rgba(254, 205, 211, 0.58)',
    glowB: 'rgba(253, 230, 138, 0.44)',
  },
  indigo: {
    accent: '#2563EB',
    softBg: '#EFF6FF',
    border: '#BFDBFE',
    glowA: 'rgba(191, 219, 254, 0.58)',
    glowB: 'rgba(221, 214, 254, 0.44)',
  },
  sage: {
    accent: '#059669',
    softBg: '#ECFDF5',
    border: '#A7F3D0',
    glowA: 'rgba(167, 243, 208, 0.54)',
    glowB: 'rgba(191, 219, 254, 0.42)',
  },
  obsidian: {
    accent: '#7C3AED',
    softBg: '#F5F3FF',
    border: '#DDD6FE',
    glowA: 'rgba(221, 214, 254, 0.56)',
    glowB: 'rgba(253, 230, 138, 0.42)',
  },
};

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawItsLifeMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  drawRoundedRect(ctx, 0, 0, 64, 64, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E8E4DC';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(32, 34, 19, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(254, 243, 199, 0.78)';
  ctx.fill();

  ctx.lineCap = 'round';
  ctx.lineWidth = 4.5;

  ctx.strokeStyle = '#18181B';
  ctx.beginPath();
  ctx.moveTo(32, 49);
  ctx.lineTo(32, 33);
  ctx.stroke();

  ctx.strokeStyle = '#FF6B6B';
  ctx.beginPath();
  ctx.moveTo(32, 34);
  ctx.quadraticCurveTo(32, 24, 19, 18);
  ctx.stroke();

  ctx.strokeStyle = '#10B981';
  ctx.beginPath();
  ctx.moveTo(32, 34);
  ctx.quadraticCurveTo(32, 24, 45, 18);
  ctx.stroke();

  ctx.strokeStyle = '#3B82F6';
  ctx.beginPath();
  ctx.moveTo(32, 34);
  ctx.lineTo(32, 16);
  ctx.stroke();

  const dots: Array<[number, number, number, string]> = [
    [19, 17, 4.5, '#FF6B6B'],
    [32, 14, 4.5, '#3B82F6'],
    [45, 17, 4.5, '#10B981'],
    [32, 49, 4, '#F59E0B'],
  ];
  for (const [cx, cy, r, fill] of dots) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Generates a bright, warm, colorful 1080x1920 (9:16) watermark-free ItsLife Ending Poster PNG.
 */
export async function renderEndingReceiptPng(params: {
  scenario: Scenario;
  run: ActiveRunState;
  ending: EndingDefinition;
  rarityPct: number;
  lang: Language;
  playerName?: string;
}): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed gracefully with fallback fonts
    }
  }

  const { scenario, run, ending, rarityPct, lang, playerName } = params;
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const mood = MOOD_THEMES[ending.atmosphere];

  // 1. Warm Sunlit Cream Canvas + Airy Pastel Blooms
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, W, H);

  const glow1 = ctx.createRadialGradient(W * 0.16, H * 0.1, 40, W * 0.16, H * 0.1, 680);
  glow1.addColorStop(0, mood.glowA);
  glow1.addColorStop(1, 'rgba(250, 248, 245, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W * 0.86, H * 0.84, 30, W * 0.86, H * 0.84, 660);
  glow2.addColorStop(0, mood.glowB);
  glow2.addColorStop(1, 'rgba(250, 248, 245, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Main Elevated Crisp White Poster Card
  ctx.save();
  ctx.shadowColor = 'rgba(92, 74, 48, 0.12)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 42);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 42);
  ctx.strokeStyle = '#E8E4DC';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Harmonious 5-color ribbon clipped inside card top
  ctx.save();
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 42);
  ctx.clip();
  const ribbonColors = ['#10B981', '#3B82F6', '#FF6B6B', '#F59E0B', '#8B5CF6'];
  const segW = (W - 112) / ribbonColors.length;
  ribbonColors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(56 + i * segW, 56, segW + 2, 14);
  });
  ctx.restore();

  const padX = 112;
  const contentW = W - padX * 2;
  let y = 128;

  // 2. Top Brand Row (Vector Logo + ItsLife + Date)
  drawItsLifeMark(ctx, padX, y - 34, 52);

  ctx.font = '800 34px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillStyle = '#18181B';
  ctx.fillText('Its', padX + 66, y + 4);
  const itsW = ctx.measureText('Its').width;
  ctx.fillStyle = '#FF6B6B';
  ctx.fillText('Life', padX + 66 + itsW, y + 4);

  ctx.textAlign = 'right';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillStyle = '#71717A';
  const dateStr = new Date(run.completedAt ?? Date.now())
    .toISOString()
    .slice(0, 10);
  ctx.fillText(`${ending.code} · ${dateStr}`, W - padX, y);
  ctx.textAlign = 'left';

  y += 40;
  ctx.strokeStyle = '#EFECE5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(W - padX, y);
  ctx.stroke();

  // 3. Global Rarity & Archetype Pills
  y += 54;
  const rarityText =
    lang === 'id'
      ? `TERBUKA OLEH ${rarityPct.toFixed(1)}% PEMAIN`
      : `UNLOCKED BY ${rarityPct.toFixed(1)}% OF PLAYERS`;
  ctx.font = '700 18px "JetBrains Mono", monospace';
  const badgeW = ctx.measureText(rarityText).width + 40;
  drawRoundedRect(ctx, padX, y - 28, badgeW, 42, 21);
  ctx.fillStyle = '#FFFBEB';
  ctx.fill();
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#B45309';
  ctx.fillText(rarityText, padX + 20, y);

  // Archetype label
  y += 62;
  ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#6D28D9';
  const archPrefix =
    (playerName ? `${playerName.toUpperCase()} · ` : '') +
    pickText(ending.archetype, lang).toUpperCase();
  ctx.fillText(archPrefix, padX, y);

  // 4. Expressive Bricolage Grotesque Ending Title
  y += 76;
  ctx.font = '800 68px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillStyle = '#18181B';
  const titleLines = wrapLines(ctx, pickText(ending.title, lang), contentW, 2);
  for (const line of titleLines) {
    ctx.fillText(line, padX, y);
    y += 78;
  }

  // Warm Coral Quote Box
  y += 6;
  ctx.font = 'italic 500 28px "Plus Jakarta Sans", sans-serif';
  const quoteLines = wrapLines(
    ctx,
    `“${pickText(ending.quote, lang)}”`,
    contentW - 60,
    3
  );
  const quoteBoxH = quoteLines.length * 40 + 40;
  drawRoundedRect(ctx, padX, y, contentW, quoteBoxH, 24);
  ctx.fillStyle = '#FFF8F6';
  ctx.fill();
  ctx.strokeStyle = '#FECDD3';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Left coral bar inside quote card
  drawRoundedRect(ctx, padX + 18, y + 18, 6, quoteBoxH - 36, 3);
  ctx.fillStyle = '#FF6B6B';
  ctx.fill();

  ctx.fillStyle = '#27272A';
  let qy = y + 46;
  for (const line of quoteLines) {
    ctx.fillText(line, padX + 42, qy);
    qy += 40;
  }
  y += quoteBoxH + 34;

  // 5. Final Life Profile: Radar (Left) + Colorful Bars (Right)
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#71717A';
  ctx.fillText(
    lang === 'id' ? 'PROFIL AKHIR HIDUP' : 'FINAL LIFE PROFILE',
    padX,
    y
  );

  y += 30;
  const radarCx = padX + 160;
  const radarCy = y + 150;
  const radarR = 116;

  // Radar soft cream background circle
  ctx.beginPath();
  ctx.arc(radarCx, radarCy, radarR + 12, 0, Math.PI * 2);
  ctx.fillStyle = '#FAF8F5';
  ctx.fill();

  for (const scale of [0.33, 0.66, 1]) {
    ctx.beginPath();
    const r = radarR * scale;
    ctx.moveTo(radarCx, radarCy - r);
    ctx.lineTo(radarCx + r, radarCy);
    ctx.lineTo(radarCx, radarCy + r);
    ctx.lineTo(radarCx - r, radarCy);
    ctx.closePath();
    ctx.strokeStyle = '#E4DFD5';
    ctx.lineWidth = 1.75;
    ctx.stroke();
  }

  const pts = [
    { x: radarCx, y: radarCy - (run.stats.vitality / 100) * radarR, col: '#10B981' },
    { x: radarCx + (run.stats.clarity / 100) * radarR, y: radarCy, col: '#3B82F6' },
    { x: radarCx, y: radarCy + (run.stats.bond / 100) * radarR, col: '#FF6B6B' },
    { x: radarCx - (run.stats.fortune / 100) * radarR, y: radarCy, col: '#F59E0B' },
  ];
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fillStyle = `${mood.accent}24`;
  ctx.fill();
  ctx.strokeStyle = mood.accent;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Colorful vertex dots on radar
  for (const p of pts) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = p.col;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillStyle = '#52525B';
  ctx.textAlign = 'center';
  ctx.fillText(STAT_META.vitality.label[lang].slice(0, 3).toUpperCase(), radarCx, radarCy - radarR - 18);
  ctx.fillText(STAT_META.bond.label[lang].slice(0, 3).toUpperCase(), radarCx, radarCy + radarR + 30);
  ctx.textAlign = 'left';
  ctx.fillText(STAT_META.clarity.label[lang].slice(0, 3).toUpperCase(), radarCx + radarR + 14, radarCy + 5);
  ctx.textAlign = 'right';
  ctx.fillText(STAT_META.fortune.label[lang].slice(0, 3).toUpperCase(), radarCx - radarR - 14, radarCy + 5);
  ctx.textAlign = 'left';

  // Stat bars on right side
  const barX = padX + 360;
  const barW = contentW - 360;
  let barY = y + 36;
  for (const key of STAT_KEYS) {
    const val = run.stats[key];
    const meta = STAT_META[key];
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#18181B';
    ctx.fillText(meta.label[lang], barX, barY);

    ctx.textAlign = 'right';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = meta.textHex;
    ctx.fillText(String(val), W - padX, barY);
    ctx.textAlign = 'left';

    barY += 14;
    drawRoundedRect(ctx, barX, barY, barW, 14, 7);
    ctx.fillStyle = '#F1ECE4';
    ctx.fill();

    drawRoundedRect(ctx, barX, barY, Math.max(14, (barW * val) / 100), 14, 7);
    ctx.fillStyle = meta.color;
    ctx.fill();

    barY += 56;
  }

  // 6. Top 3 Pivotal Choices
  y = Math.max(y + 324, barY + 22);
  ctx.strokeStyle = '#EFECE5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(W - padX, y);
  ctx.stroke();

  y += 46;
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#71717A';
  ctx.fillText(
    lang === 'id' ? '3 PILIHAN YANG MEMBENTUK ARAH' : '3 PIVOTAL TURNING POINTS',
    padX,
    y
  );

  const pivotal = run.history.filter((h) => h.isPivotal);
  const top3 = (pivotal.length >= 3 ? pivotal : run.history).slice(0, 3);
  const chipPalette = [
    { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
    { bg: '#FFF1F2', text: '#E11D48', border: '#FECDD3' },
    { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' },
  ];
  y += 28;

  for (let idx = 0; idx < top3.length; idx += 1) {
    const entry = top3[idx];
    const pal = chipPalette[idx % chipPalette.length];

    drawRoundedRect(ctx, padX, y, contentW, 118, 22);
    ctx.fillStyle = '#FAF8F5';
    ctx.fill();
    ctx.strokeStyle = '#E8E4DC';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Number pill
    drawRoundedRect(ctx, padX + 20, y + 20, 44, 32, 10);
    ctx.fillStyle = pal.bg;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillStyle = pal.text;
    ctx.fillText(`0${idx + 1}`, padX + 31, y + 42);

    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillStyle = '#71717A';
    const stepTag = pickText(entry.nodeTitle, lang).toUpperCase();
    ctx.fillText(stepTag.slice(0, 46), padX + 78, y + 42);

    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#18181B';
    const choiceLines = wrapLines(
      ctx,
      pickText(entry.choiceLabel, lang),
      contentW - 52,
      2
    );
    ctx.fillText(choiceLines[0] ?? '', padX + 24, y + 80);
    if (choiceLines[1]) {
      ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#52525B';
      ctx.fillText(choiceLines[1], padX + 24, y + 106);
    }

    y += 134;
  }

  // 7. Keepsakes Strip
  const catalog = { ...MAIN_KEEPSAKES, ...(scenario.keepsakes ?? {}) };
  const ownedKeepsakes = run.keepsakeIds
    .map((id) => catalog[id])
    .filter(Boolean)
    .slice(0, 3);

  if (ownedKeepsakes.length > 0 && y < H - 220) {
    y += 18;
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillStyle = '#71717A';
    ctx.fillText(
      lang === 'id' ? 'KENANGAN TERBAWA' : 'KEEPSAKES CARRIED',
      padX,
      y
    );

    y += 22;
    let chipX = padX;
    ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
    for (const ks of ownedKeepsakes) {
      const label = pickText(ks.name, lang);
      const cw = ctx.measureText(label).width + 38;
      if (chipX + cw > W - padX) break;
      drawRoundedRect(ctx, chipX, y, cw, 44, 22);
      ctx.fillStyle = '#FFFBEB';
      ctx.fill();
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#B45309';
      ctx.fillText(label, chipX + 19, y + 29);
      chipX += cw + 14;
    }
  }

  // 8. Clean Editorial Footer with Handcrafted "Crafted by KM" Signature
  const footerY = H - 104;
  ctx.strokeStyle = '#EFECE5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, footerY - 42);
  ctx.lineTo(W - padX, footerY - 42);
  ctx.stroke();

  ctx.font = '700 24px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillStyle = '#18181B';
  ctx.fillText(pickText(scenario.title, lang), padX, footerY - 4);

  const completedQuests = Object.values(run.quests ?? {}).filter(
    (q) => q.status === 'completed'
  ).length;
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillStyle = '#71717A';
  ctx.fillText(
    `${run.history.length} ${lang === 'id' ? 'LANGKAH' : 'TURNS'} · ${run.keepsakeIds.length} ${
      lang === 'id' ? 'KENANGAN' : 'RELICS'
    }${completedQuests > 0 ? ` · ${completedQuests} ${lang === 'id' ? 'MISI' : 'QUESTS'}` : ''}`,
    padX,
    footerY + 24
  );

  // Tasteful "Crafted by KM" pill + minimalist geometric KM monogram on bottom-right
  const kmBadgeW = 248;
  const kmBadgeH = 54;
  const kmBadgeX = W - padX - kmBadgeW;
  const kmBadgeY = footerY - 28;

  drawRoundedRect(ctx, kmBadgeX, kmBadgeY, kmBadgeW, kmBadgeH, 27);
  ctx.fillStyle = '#FAF8F5';
  ctx.fill();
  ctx.strokeStyle = '#E8E4DC';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mini KM geometric square inside pill
  const mx = kmBadgeX + 12;
  const my = kmBadgeY + 11;
  drawRoundedRect(ctx, mx, my, 32, 32, 9);
  ctx.fillStyle = '#18181B';
  ctx.fill();

  ctx.strokeStyle = '#FAF8F5';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // K
  ctx.beginPath();
  ctx.moveTo(mx + 8, my + 9);
  ctx.lineTo(mx + 8, my + 23);
  ctx.moveTo(mx + 8, my + 16);
  ctx.lineTo(mx + 14, my + 9.5);
  ctx.moveTo(mx + 10.5, my + 13.5);
  ctx.lineTo(mx + 14.5, my + 23);
  ctx.stroke();
  // M
  ctx.beginPath();
  ctx.moveTo(mx + 17, my + 23);
  ctx.lineTo(mx + 17, my + 10);
  ctx.lineTo(mx + 21, my + 16.5);
  ctx.lineTo(mx + 25, my + 10);
  ctx.lineTo(mx + 25, my + 23);
  ctx.stroke();
  // Warm coral dot
  ctx.beginPath();
  ctx.arc(mx + 26, my + 6.5, 2.3, 0, Math.PI * 2);
  ctx.fillStyle = '#FF6B6B';
  ctx.fill();

  ctx.font = '700 20px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillStyle = '#18181B';
  ctx.fillText('Crafted by KM', kmBadgeX + 56, kmBadgeY + 34);

  return canvas.toDataURL('image/png');
}
