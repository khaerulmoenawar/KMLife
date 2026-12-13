import { LifeEventModalData, LifeState } from '../types';
import { formatIdr } from '../format';

/**
 * Living Business & Startup Simulation Events.
 * STRICT COHERENCE:
 * - Only triggers when the player owns at least 1 business AND is Age 18+.
 * - Uses businessUpdate (revenueMult, reputationDelta, exitSellPrice) so every
 *   decision genuinely scales, protects, or EXITS your business for hundreds of millions to billions!
 */
export function pickBusinessEventForYear(
  state: LifeState,
  rand: () => number
): LifeEventModalData | null {
  if (state.age < 18 || state.businesses.length === 0) return null;
  const biz = state.businesses[Math.floor(rand() * state.businesses.length)];
  const seen = new Set(state.seenEventIds ?? []);
  const rep = biz.reputation ?? 65;
  const annualProfit = Math.max(12_000_000, (biz.monthlyRevenue - biz.monthlyExpense) * 12);
  const exitValuation = biz.valuation ?? Math.round(annualProfit * (2.8 + biz.level * 0.8));

  const candidates: LifeEventModalData[] = [];

  // 1. VIRAL KILASGRAM BOOM
  if (!seen.has(`biz_viral_${biz.id}_${biz.level}`)) {
    candidates.push({
      id: `biz_viral_${biz.id}_${biz.level}`,
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: `BISNIS · ${biz.name.id.toUpperCase()}`, en: `BUSINESS · ${biz.name.en.toUpperCase()}` },
      title: { id: `${biz.name.id} Mendadak Viral di KilasGram!`, en: `${biz.name.en} Goes Viral Overnight!` },
      body: {
        id: `Video ulasan pelanggan soal ${biz.name.id} ditonton 1,8 juta kali dalam semalam! Pesanan melonjak 3× lipat dan antrean mengular sampai depan pintu.`,
        en: `A customer review of ${biz.name.en} hits 1.8M views overnight! Orders triple and lines wrap around the corner.`,
      },
      choices: [
        {
          id: 'biz_scale_fast',
          label: { id: 'Rekrut tim tambahan & tambah stok cepat (Rp 12 jt · Omzet +30%)', en: 'Hire temp crew & restock fast (Rp 12M · Revenue +30%)' },
          costCash: 12_000_000,
          effects: {
            primary: { stress: 6, happiness: 10 },
            skillXp: { business: 60 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.3, reputationDelta: 10 },
            outcomeText: { id: `Momentum viral berubah jadi pelanggan tetap—omzet ${biz.name.id} melompat 30%!`, en: `Viral traffic sticks—${biz.name.en} revenue jumps 30%!` },
          },
        },
        {
          id: 'biz_guard_quality',
          label: { id: 'Batasi kuota harian demi jaga kualitas layanan (+15 Reputasi · Omzet +12%)', en: 'Cap daily orders to protect quality (+15 Rep · Revenue +12%)' },
          effects: {
            primary: { happiness: 8, stress: 1 },
            skillXp: { business: 40 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.12, reputationDelta: 15 },
            outcomeText: { id: 'Pelanggan memuji standar rasa & pelayananmu yang tidak turun meski sedang ramai.', en: 'Customers rave that quality never slipped during the rush.' },
          },
        },
      ],
    });
  }

  // 2. 1-STAR REVIEW PR CRISIS
  if (!seen.has(`biz_pr_crisis_${biz.id}`)) {
    candidates.push({
      id: `biz_pr_crisis_${biz.id}`,
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'KRISIS PR BISNIS', en: 'BUSINESS PR CRISIS' },
      title: { id: `Ulasan Bintang 1 Soal ${biz.name.id} Ramai Dibagikan`, en: `Viral 1-Star Complaint Hits ${biz.name.en}` },
      body: {
        id: 'Seorang pembeli mengeluhkan keterlambatan dan kemasan rusak di media sosial. Utasnya mulai dibaca ribuan calon pelanggan.',
        en: 'A buyer posts photos of a late, damaged order. Thousands of potential customers are reading the thread.',
      },
      choices: [
        {
          id: 'pr_transparent',
          label: { id: 'Minta maaf terbuka, ganti rugi penuh Rp 3 jt & perbaiki SOP', en: 'Apologize openly, refund Rp 3M, and publish the SOP fix' },
          costCash: 3_000_000,
          effects: {
            primary: { stress: 3, happiness: 6 },
            secondary: { leadership: 6, charm: 5 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.08, reputationDelta: 14 },
            outcomeText: { id: 'Kejujuranmu justru membalikkan simpati warganet—reputasi merekmu melesat naik!', en: 'Radical accountability flips public sentiment—your brand trust surges!' },
          },
        },
        {
          id: 'pr_ignore',
          label: { id: 'Diamkan saja sampai tenggelam oleh berita lain', en: 'Stay silent and hope the algorithm moves on' },
          effects: {
            primary: { stress: 5 },
            businessUpdate: { businessId: biz.id, revenueMult: 0.86, reputationDelta: -18 },
            outcomeText: { id: 'Beberapa pelanggan setia pindah ke kompetitor. Omzet turun 14% tahun ini.', en: 'Loyal buyers drift to competitors. Revenue dips 14% this year.' },
          },
        },
      ],
    });
  }

  // 3. SUPPLIER COST SPIKE
  if (!seen.has(`biz_supplier_${biz.id}`)) {
    candidates.push({
      id: `biz_supplier_${biz.id}`,
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'RANTAI PASOK', en: 'SUPPLY CHAIN' },
      title: { id: `Harga Bahan Baku ${biz.name.id} Naik 20%`, en: `Supplier Costs for ${biz.name.en} Jump 20%` },
      body: {
        id: 'Pemasok utama menaikkan harga kontrak karena ongkos logistik. Jika dibiarkan, margin bulananmu akan tergerus.',
        en: 'Your primary vendor hikes prices due to logistics costs, squeezing your monthly operating margin.',
      },
      choices: [
        {
          id: 'sup_silver',
          label: { id: '[Lidah Perak] Negosiasi kontrak tahunan langsung dengan pemasok grosir', en: '[Silver-Tongued] Negotiate a direct annual bulk-pricing deal' },
          requiredTrait: 'silver_tongued',
          effects: {
            primary: { happiness: 7 },
            skillXp: { negotiation: 55, business: 40 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.15, reputationDelta: 6 },
            outcomeText: { id: 'Kamu berhasil mengunci harga lebih rendah dari sebelum kenaikan—margin makin tebal!', en: 'You lock in rates lower than before the hike—widening your margin!' },
          },
        },
        {
          id: 'sup_reprice',
          label: { id: 'Naikkan harga jual secara elegan dengan paket bundling bernilai tambah', en: 'Adjust pricing gracefully with value-added bundles' },
          effects: {
            skillXp: { business: 40 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.1, reputationDelta: 4 },
            outcomeText: { id: 'Pelanggan menerima paket baru dengan antusias dan arus kas tetap sehat.', en: 'Buyers love the bundled value and margins stay strong.' },
          },
        },
        {
          id: 'sup_absorb',
          label: { id: 'Tahan harga jual sementara demi lindungi daya beli pelanggan', en: 'Absorb the cost hike temporarily to protect loyal customers' },
          effects: {
            primary: { happiness: 4 },
            businessUpdate: { businessId: biz.id, revenueMult: 0.94, reputationDelta: 12 },
            outcomeText: { id: 'Margin menyempit sebentar, tetapi kesetiaan pelanggan menguat drastis.', en: 'Profit dips briefly while customer loyalty spikes.' },
          },
        },
      ],
    });
  }

  // 4. ANGEL / STRATEGIC ACQUISITION OFFER (STARTUP EXIT!)
  if ((biz.level >= 2 || rep >= 72) && !seen.has(`biz_exit_${biz.id}_${biz.level}`)) {
    const buyoutPrice = Math.max(180_000_000, exitValuation);
    candidates.push({
      id: `biz_exit_${biz.id}_${biz.level}`,
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'TAWARAN AKUISISI · EXIT!', en: 'ACQUISITION OFFER · EXIT!' },
      title: {
        id: `Grup Investor Menawar ${biz.name.id} Senilai ${formatIdr(buyoutPrice)}!`,
        en: `Strategic Group Offers ${formatIdr(buyoutPrice)} to Acquire ${biz.name.en}!`,
      },
      body: {
        id: `Pertumbuhan rapi dan reputasi ${rep}/100 milik ${biz.name.id} menarik minat konsorsium besar. Mereka menyodorkan term-sheet tunai untuk membeli 100% usahamu hari ini.`,
        en: `Strong cashflow and a ${rep}/100 reputation drew a major holding group. They slide a cash term-sheet across the table to buy 100% of ${biz.name.en} today.`,
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'biz_take_exit',
          label: {
            id: `Tanda Tangani Akuisisi! Cair Tunai ${formatIdr(buyoutPrice)}`,
            en: `Sign the Acquisition! Cash Out ${formatIdr(buyoutPrice)}`,
          },
          effects: {
            primary: { happiness: 18, stress: -15 },
            secondary: { network: 12, leadership: 10 },
            businessUpdate: { businessId: biz.id, exitSellPrice: buyoutPrice },
            setFlag: { achieved_business_exit: true },
            keepsake: {
              kind: 'sk_kerja',
              title: { id: `Akta Akuisisi ${biz.name.id}`, en: `Acquisition Deed · ${biz.name.en}` },
              subtitle: { id: `Exit Tunai ${formatIdr(buyoutPrice)}`, en: `Cash Exit ${formatIdr(buyoutPrice)}` },
              stampText: 'EXIT',
              detailLines: [
                { id: `Membangun dari nol hingga diakuisisi senilai ${formatIdr(buyoutPrice)}.`, en: `Built from scratch to a ${formatIdr(buyoutPrice)} strategic exit.` },
              ],
            },
            outcomeText: {
              id: `Tinta kontrak mengering—dana ${formatIdr(buyoutPrice)} masuk ke rekeningmu! Namamu tercatat sebagai founder yang berhasil exit.`,
              en: `The ink dries—${formatIdr(buyoutPrice)} wires straight to your account! You officially achieved a founder exit.`,
            },
          },
        },
        {
          id: 'biz_reject_exit',
          label: { id: 'Tolak Tawaran — Terus Besarkan Sendiri (Omzet +22%)', en: 'Decline Offer — Keep Scaling Independently (+22% Revenue)' },
          effects: {
            primary: { happiness: 8, stress: 3 },
            secondary: { leadership: 8 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.22, reputationDelta: 12 },
            outcomeText: { id: 'Kabar penolakan akuisisi justru menaikkan pamor merekmu di seluruh pasar!', en: 'Word of turning down a buyout rockets your brand prestige!' },
          },
        },
      ],
    });
  }

  // 5. FRANCHISE & EXPANSION OPPORTUNITY
  if (!seen.has(`biz_franchise_${biz.id}`)) {
    candidates.push({
      id: `biz_franchise_${biz.id}`,
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'EKSPANSI KEMITRAAN', en: 'FRANCHISE INQUIRY' },
      title: { id: `Pengusaha Luar Kota Ingin Lisensi Merek ${biz.name.id}`, en: `Out-of-Town Operator Wants to Franchise ${biz.name.en}` },
      body: {
        id: 'Seorang mitra potensial menawarkan biaya lisensi Rp 25 juta untuk membuka cabang kedua dengan standar merekmu.',
        en: 'A vetted operator offers a Rp 25M licensing fee to open a sister branch under your playbook.',
      },
      choices: [
        {
          id: 'fran_approve',
          label: { id: 'Setujui Kemitraan (+Rp 25 jt Lisensi · Omzet +18%)', en: 'Approve Franchise (+Rp 25M Fee · +18% Revenue)' },
          effects: {
            cashDelta: 25_000_000,
            primary: { stress: 4, happiness: 9 },
            skillXp: { business: 50, leadership: 35 },
            businessUpdate: { businessId: biz.id, revenueMult: 1.18, reputationDelta: 8 },
            outcomeText: { id: `Cabang mitra pertama ${biz.name.id} resmi buka dengan antrean ramai!`, en: `Your first licensed branch of ${biz.name.en} opens to packed crowds!` },
          },
        },
        {
          id: 'fran_boutique',
          label: { id: 'Fokus perkuat gerai utama dulu agar kontrol kualitas 100%', en: 'Stay focused on your flagship for 100% quality control' },
          effects: {
            primary: { stress: -3, happiness: 5 },
            businessUpdate: { businessId: biz.id, reputationDelta: 10 },
            outcomeText: { id: 'Gerai utamamu makin terkenal karena konsistensi tanpa kompromi.', en: 'Your flagship becomes famous for uncompromising consistency.' },
          },
        },
      ],
    });
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(rand() * candidates.length)];
}
