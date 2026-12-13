import { Language } from '@/types/story';
import { LifeState } from './types';
import { computeNetWorth, formatIdr } from './format';
import { buildLifeMirrorAnalysis } from './engine';
import { getCityById } from './data/worldData';

/**
 * Generates a high-resolution 1080x1920 (9:16) editorial Obituary & Life Receipt PNG card.
 * Matches ItsLife by KM's sunlit warm cream palette with Live Global Rarity % and "Crafted by KM" signature.
 */
export function downloadLifeObituaryCard(
  life: LifeState,
  lang: Language,
  globalRarityPct?: number | null
): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const nw = computeNetWorth(life);
  const mirror = buildLifeMirrorAnalysis(life);
  const city = getCityById(life.cityId);

  // Sunlit cream background with subtle warm radial washes
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, 1080, 1920);

  const g1 = ctx.createRadialGradient(180, 260, 40, 180, 260, 620);
  g1.addColorStop(0, 'rgba(253, 230, 138, 0.45)');
  g1.addColorStop(1, 'rgba(250, 248, 245, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 1080, 1920);

  const g2 = ctx.createRadialGradient(900, 1520, 40, 900, 1520, 640);
  g2.addColorStop(0, 'rgba(191, 219, 254, 0.42)');
  g2.addColorStop(1, 'rgba(250, 248, 245, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 1080, 1920);

  // Elevated editorial sheet
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E8E4DC';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(64, 84, 952, 1752, 48);
  ctx.fill();
  ctx.stroke();

  // Top Header Strip
  ctx.fillStyle = '#FF6B6B';
  ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('ITSLIFE BY KM // LIFE CHRONICLE RECEIPT', 124, 176);

  ctx.fillStyle = '#71717A';
  ctx.font = '600 22px monospace';
  const subHeader = life.dailySeed
    ? `GEN ${life.generation} · ${city.name.toUpperCase()} · DAILY ${life.dailySeed}`
    : `GEN ${life.generation} · ${city.name.toUpperCase()}`;
  ctx.fillText(subHeader, 124, 218);

  // Archetype Pill + Optional Global Rarity %
  ctx.fillStyle = '#FFFBEB';
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(124, 268, 832, 74, 24);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#B45309';
  ctx.font = '800 24px monospace';
  const raritySuffix =
    typeof globalRarityPct === 'number'
      ? lang === 'id'
        ? ` · ${globalRarityPct}% PEMAIN`
        : ` · ${globalRarityPct}% GLOBAL`
      : '';
  ctx.fillText(`★ ${mirror.archetype[lang]}${raritySuffix}`, 152, 315);

  // Name & Years
  ctx.fillStyle = '#18181B';
  ctx.font = '800 72px "Bricolage Grotesque", system-ui, sans-serif';
  const displayName = `${life.name}${life.education.degreeSuffix ? `, ${life.education.degreeSuffix}` : ''}`;
  ctx.fillText(displayName.slice(0, 22), 124, 445);

  ctx.fillStyle = '#52525B';
  ctx.font = '600 32px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `${life.birthYear} – ${life.currentYear} · ${life.age} ${lang === 'id' ? 'Tahun' : 'Years Old'}`,
    124,
    502
  );

  // Cause / Headline
  ctx.fillStyle = '#3F3F46';
  ctx.font = 'italic 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    (life.causeOfDeath?.[lang] ?? (lang === 'id' ? 'Hidup yang dijalani sepenuh hati.' : 'A life lived wholeheartedly.')).slice(0, 52),
    124,
    566
  );

  // Divider
  ctx.strokeStyle = '#F4F1EA';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(124, 616);
  ctx.lineTo(956, 616);
  ctx.stroke();

  // Key Numbers Grid
  const boxes = [
    {
      label: lang === 'id' ? 'KEKAYAAN AKHIR' : 'FINAL NET WORTH',
      val: formatIdr(nw.total),
      bg: '#ECFDF5',
      ink: '#047857',
    },
    {
      label: lang === 'id' ? 'STEMPEL DIRAIH' : 'STAMPS EARNED',
      val: `${life.stamps.length} / 32`,
      bg: '#EFF6FF',
      ink: '#1D4ED8',
    },
    {
      label: lang === 'id' ? 'MINI-GAME MENANG' : 'CHALLENGES WON',
      val: `${life.statsTracker.miniGamesWon}/${life.statsTracker.miniGamesPlayed}`,
      bg: '#FFFBEB',
      ink: '#B45309',
    },
    {
      label: lang === 'id' ? 'ALUR HIDUP' : 'LIFE ARC',
      val: mirror.storyArc[lang].slice(0, 18),
      bg: '#FFF1F2',
      ink: '#BE123C',
    },
  ];

  boxes.forEach((b, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = 124 + col * 428;
    const by = 660 + row * 176;
    ctx.fillStyle = b.bg;
    ctx.beginPath();
    ctx.roundRect(bx, by, 404, 148, 28);
    ctx.fill();
    ctx.fillStyle = '#71717A';
    ctx.font = '700 20px monospace';
    ctx.fillText(b.label, bx + 28, by + 48);
    ctx.fillStyle = b.ink;
    ctx.font = '800 36px "Bricolage Grotesque", system-ui, sans-serif';
    ctx.fillText(b.val, bx + 28, by + 108);
  });

  // 4 Life Pillars
  ctx.fillStyle = '#18181B';
  ctx.font = '800 28px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(lang === 'id' ? '4 PILAR CERMIN DIRI' : '4 LIFE MIRROR PILLARS', 124, 1080);

  mirror.pillars.forEach((p, idx) => {
    const y = 1135 + idx * 105;
    ctx.fillStyle = '#3F3F46';
    ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(p.label[lang], 124, y);
    ctx.fillStyle = '#18181B';
    ctx.font = '800 24px monospace';
    ctx.fillText(`${p.score}/100`, 858, y);

    ctx.fillStyle = '#F4F1EA';
    ctx.beginPath();
    ctx.roundRect(124, y + 18, 832, 24, 12);
    ctx.fill();

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.roundRect(124, y + 18, Math.max(24, (832 * p.score) / 100), 24, 12);
    ctx.fill();
  });

  // Closing Reflection Box
  ctx.fillStyle = '#FAF8F5';
  ctx.strokeStyle = '#E8E4DC';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(124, 1560, 832, 130, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#52525B';
  ctx.font = 'italic 24px "Plus Jakarta Sans", system-ui, sans-serif';
  const quote = mirror.closingReflection[lang];
  ctx.fillText(quote.slice(0, 62), 156, 1615);
  ctx.fillText(quote.slice(62, 126), 156, 1652);

  // Crafted by KM Signature Footer Pill
  const kmBadgeW = 340;
  const kmBadgeH = 54;
  const kmBadgeX = 540 - kmBadgeW / 2;
  const kmBadgeY = 1736;
  ctx.fillStyle = '#18181B';
  ctx.beginPath();
  ctx.roundRect(kmBadgeX, kmBadgeY, kmBadgeW, kmBadgeH, 27);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ITSLIFE · CRAFTED BY KM', 540, kmBadgeY + 35);
  ctx.textAlign = 'left';

  const link = document.createElement('a');
  link.download = `itslife-${life.name.toLowerCase().replace(/\s+/g, '-')}-${life.birthYear}-${life.currentYear}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
