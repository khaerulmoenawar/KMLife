import { useState } from 'react';
import {
  BarChart3,
  Car,
  Coins,
  Home,
  Laptop,
  LineChart,
  Lock,
  PiggyBank,
  ReceiptText,
  ShoppingBag,
  Wallet,
} from 'lucide-react';
import { Language } from '@/types/story';
import { AutoInvestProfile, LifeState, RiskTier } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { computePayslip } from '@/life/engine';
import { computeNetWorth, formatIdr } from '@/life/format';
import {
  AGE_GATES,
  getAgeGateStatus,
  insufficientFundsText,
  unlockBadgeText,
} from '@/life/ageGates';
import {
  computeKprMonthly,
  GADGETS_CATALOG,
  INVESTMENT_INSTRUMENTS,
  PROPERTIES_CATALOG,
  VEHICLES_CATALOG,
} from '@/life/data/assetsData';

interface Props {
  life: LifeState;
  lang: Language;
}

const RISK_META: Record<RiskTier, { id: string; en: string; cls: string }> = {
  low: { id: 'Risiko Rendah', en: 'Low Risk', cls: 'bg-[#ECFDF5] text-[#047857]' },
  medium: { id: 'Risiko Sedang', en: 'Medium Risk', cls: 'bg-[#EFF6FF] text-[#1D4ED8]' },
  high: { id: 'Risiko Tinggi', en: 'High Risk', cls: 'bg-[#FFFBEB] text-[#B45309]' },
  very_high: { id: 'Risiko Sangat Tinggi', en: 'Very High Risk', cls: 'bg-[#FFF1F2] text-[#BE123C]' },
};

export function AssetsTab({ life, lang }: Props) {
  const countPiggyBank = useLifeStore((s) => s.countPiggyBank);
  const buyInvestment = useLifeStore((s) => s.buyInvestment);
  const sellInvestment = useLifeStore((s) => s.sellInvestment);
  const updateAutoInvest = useLifeStore((s) => s.updateAutoInvest);
  const buyVehicle = useLifeStore((s) => s.buyVehicle);
  const buyProperty = useLifeStore((s) => s.buyProperty);
  const buyGadget = useLifeStore((s) => s.buyGadget);
  const repayDebt = useLifeStore((s) => s.repayDebt);
  const startSimExam = useLifeStore((s) => s.startSimExam);

  const gates = getAgeGateStatus(life.age);
  const [subTab, setSubTab] = useState<'savings' | 'shop' | 'portfolio'>('savings');
  const [shopCat, setShopCat] = useState<'invest' | 'vehicles' | 'property' | 'gadgets'>(
    gates.canInvest ? 'invest' : 'gadgets'
  );
  const [portoView, setPortoView] = useState<'summary' | 'chart' | 'alloc' | 'news'>('summary');
  const [autoAmt, setAutoAmt] = useState<number>(life.autoInvest.monthlyAmount || 1_000_000);
  const [autoProf, setAutoProf] = useState<AutoInvestProfile>(life.autoInvest.profile);
  const [autoEnabled, setAutoEnabled] = useState<boolean>(life.autoInvest.enabled);
  const [autoRebal, setAutoRebal] = useState<boolean>(life.autoInvest.autoRebalance);

  const nw = computeNetWorth(life);
  const payslip = computePayslip(life);
  const ledger = life.ledger ?? [];

  // =========================================================================
  // STRICT AGE GATE 1: AGES 0-5 (TODDLER — LOCKED ASSET & BANKING VIEW)
  // =========================================================================
  if (gates.isToddler) {
    return (
      <div className="space-y-4">
        <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-4 shadow-2xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]">
            <PiggyBank className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] border border-[#E8E4DC] px-3 py-1 font-mono text-[10px] font-extrabold uppercase text-[#52525B]">
              <Lock className="h-3 w-3" />
              {lang === 'id' ? `USIA ${life.age} · KEUANGAN DIKELOLA ORANG TUA` : `AGE ${life.age} · MANAGED BY PARENTS`}
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Celengan Pertamamu Belum Dibuka!' : 'Your First Piggy Bank Isn’t Open Yet!'}
            </h3>
            <p className="mx-auto max-w-md text-xs leading-relaxed text-[#52525B]">
              {lang === 'id'
                ? 'Di usia balita, kebutuhan makan, mainan, dan kesehatan ditanggung penuh oleh orang tua. Tabungan keluarga kecilmu aman tersimpan untuk masa depan.'
                : 'As a toddler, parents cover every meal and doctor visit. No trading, vehicles, mortgages, or loans yet—just focus on growing up!'}
            </p>
            <div className="mx-auto mt-2 inline-flex items-center gap-2 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] px-4 py-2 font-mono text-xs font-bold tabular-nums text-[#18181B]">
              <span>{lang === 'id' ? 'Tabungan Masa Depan (Orang Tua):' : 'Family Future Fund:'}</span>
              <span className="text-[#059669]">{formatIdr(life.cash)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-left pt-2">
            <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#18181B]">{lang === 'id' ? 'Celengan & Uang Jajan' : 'Piggy Bank & Allowance'}</p>
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#047857]">{unlockBadgeText(6, lang)}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#18181B]">{lang === 'id' ? 'Saham, Kripto, Properti & KPR' : 'Investing, Vehicles & Mortgages'}</p>
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#52525B]">{unlockBadgeText(18, lang)}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STRICT AGE GATE 2: AGES 6-14 (ELEMENTARY & MIDDLE SCHOOL — PIGGY BANK MODE)
  // =========================================================================
  if (gates.isChild) {
    return (
      <div className="space-y-4">
        <section className="rounded-3xl border border-[#A7F3D0] bg-white p-5 space-y-4 shadow-2xs">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#059669]">
                <PiggyBank className="h-3.5 w-3.5" />
                {lang === 'id' ? 'CELENGAN & UANG JAJAN' : 'PIGGY BANK & ALLOWANCE'}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#18181B]">
                {formatIdr(life.cash, false)}
              </p>
            </div>
            <span className="rounded-xl bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#047857]">
              {lang === 'id' ? `USIA ${life.age}` : `AGE ${life.age}`}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#52525B]">
            {lang === 'id'
              ? 'Setiap tahun kamu menerima uang jajan sekolah yang otomatis masuk ke celengan. Simpan baik-baik untuk masa SMA dan kuliah nanti!'
              : 'Every school year your pocket allowance goes straight into your piggy bank. Save steadily for high school and adulthood!'}
          </p>

          <button
            type="button"
            disabled={Boolean(life.piggyBankCountedThisYear)}
            onClick={countPiggyBank}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-[#10B981] py-3 text-xs font-extrabold text-white transition hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Coins className="h-4 w-4" />
            {life.piggyBankCountedThisYear
              ? lang === 'id' ? 'Celengan Sudah Dirapikan Tahun Ini' : 'Piggy Bank Organized This Year'
              : lang === 'id' ? 'Hitung Koin & Rapikan Celengan (+Rp 120rb · +Disiplin)' : 'Count Spare Coins & Tidy Piggy Bank (+Rp 120k)'}
          </button>
        </section>

        {/* Locked Adult Asset Preview */}
        <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
          <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#18181B]">
            <Lock className="h-4 w-4 text-[#71717A]" />
            {lang === 'id' ? 'Fitur Aset yang Akan Terbuka' : 'Upcoming Asset Unlocks'}
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-2xl bg-[#FAF8F5] p-3">
              <p className="font-bold text-[#18181B]">{lang === 'id' ? 'Gadget Pelajar' : 'Student Gadgets'}</p>
              <p className="mt-0.5 font-mono text-[10px] font-bold text-[#3B82F6]">{unlockBadgeText(15, lang)}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] p-3">
              <p className="font-bold text-[#18181B]">{lang === 'id' ? 'Motor & SIM C' : 'Motorcycle & SIM C'}</p>
              <p className="mt-0.5 font-mono text-[10px] font-bold text-[#F59E0B]">{unlockBadgeText(17, lang)}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] p-3">
              <p className="font-bold text-[#18181B]">{lang === 'id' ? 'Saham, Kripto & KPR' : 'Investing & Mortgages'}</p>
              <p className="mt-0.5 font-mono text-[10px] font-bold text-[#10B981]">{unlockBadgeText(18, lang)}</p>
            </div>
          </div>
        </section>

        {/* Pocket Money Ledger */}
        {ledger.length > 0 && (
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
            <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#18181B]">
              <ReceiptText className="h-4 w-4 text-[#3B82F6]" />
              {lang === 'id' ? 'Catatan Celengan' : 'Piggy Bank Ledger'}
            </h3>
            <div className="space-y-1.5">
              {ledger.slice(0, 6).map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs">
                  <span className="truncate text-[#3F3F46]">{item.label[lang]}</span>
                  <span className={`shrink-0 font-mono font-bold tabular-nums ${item.amount >= 0 ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
                    {item.amount >= 0 ? '+' : ''}{formatIdr(item.amount)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // AGES 15-17 (HIGH SCHOOL) & 18+ (FULL ADULTHOOD)
  // =========================================================================
  const cashRatio = nw.cash + nw.investments > 0 ? Math.round((nw.cash / (nw.cash + nw.investments)) * 100) : 100;
  const roadmapStep =
    nw.total >= 1_000_000_000
      ? 5
      : life.properties.length > 0
      ? 4
      : nw.investments >= 20_000_000
      ? 3
      : life.cash >= 10_000_000 && life.pinjolDebt === 0
      ? 2
      : 1;

  const bizMonthly = life.businesses.reduce((s, b) => s + Math.max(0, b.monthlyRevenue - b.monthlyExpense), 0);
  const rentMonthly = life.properties.reduce((s, p) => s + p.rentalMonthlyIncome, 0);
  const verifiableMonthlyIncome = payslip.netMonthly + bizMonthly + rentMonthly + (life.retired ? life.pensionMonthly : 0);

  return (
    <div className="space-y-4">
      {/* 3 Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-1.5 shadow-2xs">
        {[
          { id: 'savings' as const, icon: Wallet, label: lang === 'id' ? 'Tabungan' : 'Savings', locked: false },
          { id: 'shop' as const, icon: ShoppingBag, label: lang === 'id' ? 'Beli' : 'Shop', locked: false },
          { id: 'portfolio' as const, icon: LineChart, label: lang === 'id' ? 'Portofolio' : 'Portfolio', locked: !gates.canInvest },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                active ? 'bg-[#18181B] text-white' : 'text-[#52525B] hover:bg-[#FAF8F5]'
              }`}
            >
              {t.locked ? <Lock className="h-3 w-3 opacity-70" /> : <Icon className="h-3.5 w-3.5" />}
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: SAVINGS (BUKU TABUNGAN + MUTASI LEDGER) */}
      {subTab === 'savings' && (
        <div className="space-y-4">
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#71717A]">
                  {gates.isTeen
                    ? lang === 'id' ? 'TABUNGAN PELAJAR' : 'STUDENT SAVINGS'
                    : lang === 'id' ? 'BUKU TABUNGAN' : 'BANK BOOK'}{' '}
                  · NO. 8820-{life.birthYear}
                </p>
                <p id="assets-cash-balance" className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#18181B]">
                  {formatIdr(life.cash, false)}
                </p>
              </div>
              <span className="rounded-xl bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#047857]">
                {lang === 'id' ? `Langkah ${roadmapStep}/5` : `Step ${roadmapStep}/5`}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#FAF8F5] p-3">
                <p className="font-mono text-[10px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'KEKAYAAN BERSIH' : 'NET WORTH'}
                </p>
                <p className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-[#18181B]">
                  {formatIdr(nw.total)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] p-3">
                <p className="font-mono text-[10px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'SISA TIAP BULAN' : 'MONTHLY SURPLUS'}
                </p>
                <p className={`mt-0.5 font-mono text-base font-extrabold tabular-nums ${payslip.monthlySurplus >= 0 ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
                  {payslip.monthlySurplus >= 0 ? '+' : ''}{formatIdr(payslip.monthlySurplus)}
                </p>
              </div>
            </div>

            {gates.canInvest && (
              <div>
                <div className="mb-1 flex justify-between font-mono text-[10px] font-bold tabular-nums text-[#71717A]">
                  <span>{lang === 'id' ? 'TUNAI' : 'CASH'} {cashRatio}%</span>
                  <span>{lang === 'id' ? 'INVESTASI' : 'INVESTED'} {100 - cashRatio}%</span>
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
                  <div className="bg-[#10B981]" style={{ width: `${cashRatio}%` }} />
                  <div className="bg-[#3B82F6]" style={{ width: `${100 - cashRatio}%` }} />
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3 text-center font-mono text-[11px] tabular-nums">
              <div>
                <span className="block text-[9px] text-[#71717A]">{lang === 'id' ? 'MASUK/TH' : 'IN/YR'}</span>
                <span className="font-bold text-[#059669]">+{formatIdr(life.lastYearFinancialSummary.income)}</span>
              </div>
              <div>
                <span className="block text-[9px] text-[#71717A]">{lang === 'id' ? 'KELUAR/TH' : 'OUT/YR'}</span>
                <span className="font-bold text-[#E11D48]">−{formatIdr(life.lastYearFinancialSummary.expenses)}</span>
              </div>
              <div>
                <span className="block text-[9px] text-[#71717A]">PORTO</span>
                <span className={`font-bold ${life.lastYearFinancialSummary.investmentDelta >= 0 ? 'text-[#3B82F6]' : 'text-[#E11D48]'}`}>
                  {life.lastYearFinancialSummary.investmentDelta >= 0 ? '+' : ''}
                  {formatIdr(life.lastYearFinancialSummary.investmentDelta)}
                </span>
              </div>
            </div>
          </section>

          {/* Active Debt Payoff Card (Adult 18+) */}
          {gates.canUseLoans && (life.pinjolDebt > 0 || life.paylaterDebt > 0) && (
            <section className="rounded-3xl border border-[#FECDD3] bg-[#FFF1F2] p-4 space-y-2.5">
              <p className="font-mono text-[10px] font-extrabold uppercase text-[#BE123C]">
                {lang === 'id' ? 'UTANG BERBUNGA AKTIF' : 'ACTIVE HIGH-INTEREST DEBT'}
              </p>
              {life.pinjolDebt > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white p-3">
                  <div>
                    <p className="text-xs font-extrabold text-[#BE123C]">Pinjol (+55%/th)</p>
                    <p className="font-mono text-xs font-bold tabular-nums text-[#18181B]">{formatIdr(life.pinjolDebt)}</p>
                  </div>
                  <button
                    type="button"
                    disabled={life.cash <= 0}
                    onClick={() => repayDebt('pinjol', life.pinjolDebt)}
                    className="min-h-[40px] rounded-xl bg-[#E11D48] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                  >
                    {lang === 'id' ? 'Bayar' : 'Pay Off'}
                  </button>
                </div>
              )}
              {life.paylaterDebt > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white p-3">
                  <div>
                    <p className="text-xs font-extrabold text-[#B45309]">Paylater (+18%/th)</p>
                    <p className="font-mono text-xs font-bold tabular-nums text-[#18181B]">{formatIdr(life.paylaterDebt)}</p>
                  </div>
                  <button
                    type="button"
                    disabled={life.cash <= 0}
                    onClick={() => repayDebt('paylater', life.paylaterDebt)}
                    className="min-h-[40px] rounded-xl bg-[#D97706] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                  >
                    {lang === 'id' ? 'Bayar' : 'Pay Off'}
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Owned Hard Assets */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
            <h3 className="font-display text-sm font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Harta & Aset Fisik' : 'Owned Assets & Gear'}
            </h3>
            {life.properties.length === 0 && life.vehicles.length === 0 && life.gadgets.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada kendaraan, properti, atau gadget aktif. Cek tab Beli!' : 'No vehicles, properties, or active gadgets yet. Check the Shop tab!'}
              </p>
            ) : (
              <div className="space-y-1.5 text-xs">
                {life.properties.map((p) => {
                  const def = PROPERTIES_CATALOG.find((x) => x.id === p.propertyId);
                  return (
                    <div key={p.id} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2">
                      <span className="font-bold text-[#18181B]">
                        {def?.name[lang]} {p.isKpr ? `(KPR ${Math.ceil(p.kprRemainingMonths / 12)}th)` : '(Lunas)'}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[#059669]">{formatIdr(p.marketValue)}</span>
                    </div>
                  );
                })}
                {life.vehicles.map((v) => {
                  const def = VEHICLES_CATALOG.find((x) => x.id === v.vehicleId);
                  return (
                    <div key={v.id} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2">
                      <span className="font-bold text-[#18181B]">{def?.name[lang]}</span>
                      <span className="font-mono tabular-nums text-[#71717A]">{v.boughtYear}</span>
                    </div>
                  );
                })}
                {life.gadgets.map((g) => (
                  <div key={g.kind} className="flex items-center justify-between rounded-xl bg-[#EFF6FF] px-3 py-2 text-[#1D4ED8]">
                    <span className="font-bold">{g.kind === 'phone' ? 'Smartphone Flagship' : 'Laptop Kerja Pro'}</span>
                    <span className="font-mono text-[10px] font-bold">
                      {lang === 'id' ? `Aktif s.d. Umur ${g.expiresAge}` : `Active thru Age ${g.expiresAge}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Live Financial Transaction Ledger */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
            <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#18181B]">
              <ReceiptText className="h-4 w-4 text-[#3B82F6]" />
              {lang === 'id' ? 'Mutasi Rekening Terbaru' : 'Recent Financial Ledger'}
            </h3>
            {ledger.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada transaksi tercatat.' : 'No transactions logged yet.'}
              </p>
            ) : (
              <div className="space-y-1.5">
                {ledger.slice(0, 10).map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#18181B]">{item.label[lang]}</p>
                      <p className="font-mono text-[10px] text-[#71717A]">{item.year} · {lang === 'id' ? `Usia ${item.age}` : `Age ${item.age}`}</p>
                    </div>
                    <span className={`shrink-0 font-mono font-extrabold tabular-nums ${item.amount >= 0 ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
                      {item.amount >= 0 ? '+' : ''}{formatIdr(item.amount)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* SUB-TAB 2: SHOP (Strict Age-Gating & Cash Guards) */}
      {subTab === 'shop' && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'invest', icon: BarChart3, idL: 'Investasi', enL: 'Invest', locked: !gates.canInvest },
                { id: 'vehicles', icon: Car, idL: 'Kendaraan', enL: 'Vehicles', locked: !gates.canBuyMotorcycle },
                { id: 'property', icon: Home, idL: 'Properti', enL: 'Property', locked: !gates.canBuyProperty },
                { id: 'gadgets', icon: Laptop, idL: 'Gadget', enL: 'Gadgets', locked: !gates.canBuyGadget },
              ] as const
            ).map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setShopCat(c.id)}
                  className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-2xl border py-2 text-[11px] font-bold ${
                    shopCat === c.id
                      ? 'border-[#18181B] bg-[#18181B] text-white'
                      : 'border-[#E8E4DC] bg-white text-[#52525B]'
                  }`}
                >
                  {c.locked ? <Lock className="h-3.5 w-3.5 opacity-70" /> : <Icon className="h-3.5 w-3.5" />}
                  {lang === 'id' ? c.idL : c.enL}
                </button>
              );
            })}
          </div>

          {/* 16 INVESTMENTS (Strictly Age 18+) */}
          {shopCat === 'invest' && (
            !gates.canInvest ? (
              <div className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-2">
                <Lock className="mx-auto h-7 w-7 text-[#10B981]" />
                <span className="inline-flex rounded-full bg-[#ECFDF5] px-3 py-0.5 font-mono text-[10px] font-bold text-[#047857]">
                  {unlockBadgeText(AGE_GATES.INVESTMENTS_MIN, lang)}
                </span>
                <p className="text-xs text-[#52525B]">
                  {lang === 'id'
                    ? 'Rekening Efek (RDN) untuk reksa dana, saham, emas & kripto resmi terbuka di Usia 18.'
                    : 'Brokerage accounts for stocks, bonds, gold & crypto unlock at Age 18.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {INVESTMENT_INSTRUMENTS.map((inst) => {
                  const holding = life.holdings[inst.id];
                  const mult = life.marketMultipliers[inst.id] ?? 1;
                  const riskMeta = RISK_META[inst.risk];
                  const cantMin = life.cash < inst.minBuy;
                  const cant5x = life.cash < inst.minBuy * 5;
                  return (
                    <div key={inst.id} className="rounded-2xl border border-[#E8E4DC] bg-white p-3.5 space-y-2 shadow-2xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-xs font-extrabold text-[#18181B]">{inst.ticker}</span>
                            <span className={`rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold ${riskMeta.cls}`}>
                              {riskMeta[lang]}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#18181B]">{inst.name[lang]}</p>
                          <p className="text-[11px] text-[#71717A]">{inst.description[lang]}</p>
                        </div>
                        <div className="text-right font-mono text-xs tabular-nums">
                          <p className="font-extrabold text-[#18181B]">{Math.round(mult * 100)}%</p>
                          {holding && holding.currentValue > 0 && (
                            <p className="text-[10px] font-bold text-[#059669]">{formatIdr(holding.currentValue)}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={cantMin}
                          onClick={() => buyInvestment(inst.id, inst.minBuy)}
                          className="min-h-[40px] rounded-xl bg-[#10B981] px-3 py-1.5 font-mono text-[11px] font-bold tabular-nums text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          +{formatIdr(inst.minBuy)}
                        </button>
                        <button
                          type="button"
                          disabled={cant5x}
                          onClick={() => buyInvestment(inst.id, inst.minBuy * 5)}
                          className="min-h-[40px] rounded-xl bg-[#059669] px-3 py-1.5 font-mono text-[11px] font-bold tabular-nums text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          +{formatIdr(inst.minBuy * 5)}
                        </button>
                        {cantMin && (
                          <span className="font-mono text-[10px] font-bold text-[#BE123C]">{insufficientFundsText(lang)}</span>
                        )}
                        {holding && holding.currentValue > 0 && (
                          <button
                            type="button"
                            onClick={() => sellInvestment(inst.id, holding.currentValue)}
                            className="ml-auto min-h-[40px] rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3 py-1.5 font-mono text-[11px] font-bold text-[#BE123C]"
                          >
                            {lang === 'id' ? 'Jual Semua' : 'Sell All'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* 10 VEHICLES (Motorcycles 17+ w/ SIM C, Cars 18+ w/ SIM A) */}
          {shopCat === 'vehicles' && (
            !gates.canBuyMotorcycle ? (
              <div className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-2">
                <Lock className="mx-auto h-7 w-7 text-[#F59E0B]" />
                <span className="inline-flex rounded-full bg-[#FFFBEB] px-3 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                  {unlockBadgeText(AGE_GATES.MOTORCYCLE_MIN, lang)}
                </span>
                <p className="text-xs text-[#52525B]">
                  {lang === 'id'
                    ? 'Motor terbuka di Usia 17 (wajib SIM C) dan mobil di Usia 18 (wajib SIM A).'
                    : 'Motorcycles unlock at Age 17 (SIM C required) and cars at Age 18 (SIM A required).'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex gap-2">
                  {!life.licenses.simC && gates.canTakeSimC && (
                    <button
                      type="button"
                      disabled={life.cash < 150_000}
                      onClick={() => startSimExam('simC')}
                      className="min-h-[44px] flex-1 rounded-xl border border-[#3B82F6] bg-[#EFF6FF] py-2 text-xs font-bold text-[#1D4ED8] disabled:opacity-45"
                    >
                      {lang === 'id' ? 'Bikin SIM C (Rp 150rb)' : 'Take SIM C (Rp 150k)'}
                    </button>
                  )}
                  {!life.licenses.simA && gates.canTakeSimA && (
                    <button
                      type="button"
                      disabled={life.cash < 300_000}
                      onClick={() => startSimExam('simA')}
                      className="min-h-[44px] flex-1 rounded-xl border border-[#3B82F6] bg-[#EFF6FF] py-2 text-xs font-bold text-[#1D4ED8] disabled:opacity-45"
                    >
                      {lang === 'id' ? 'Ujian SIM A (Rp 300rb)' : 'Take SIM A (Rp 300k)'}
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {VEHICLES_CATALOG.map((v) => {
                    const reqAge = v.requiresLicense === 'simC' ? AGE_GATES.MOTORCYCLE_MIN : AGE_GATES.CAR_MIN;
                    const ageLocked = life.age < reqAge;
                    const hasLic = life.licenses[v.requiresLicense];
                    const poor = life.cash < v.price;
                    return (
                      <div key={v.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-3.5 shadow-2xs">
                        <div>
                          <p className="text-xs font-bold text-[#18181B]">{v.name[lang]}</p>
                          <p className="font-mono text-[10px] tabular-nums text-[#71717A]">
                            {formatIdr(v.price)} · {lang === 'id' ? 'Rawat' : 'Upkeep'} {formatIdr(v.monthlyUpkeep)}/bln · {v.requiresLicense.toUpperCase()}
                          </p>
                          {!ageLocked && hasLic && poor && (
                            <p className="font-mono text-[10px] font-bold text-[#BE123C]">{insufficientFundsText(lang)}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={ageLocked || !hasLic || poor}
                          onClick={() => buyVehicle(v.id)}
                          className="min-h-[44px] shrink-0 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {ageLocked
                            ? unlockBadgeText(reqAge, lang)
                            : !hasLic
                            ? v.requiresLicense.toUpperCase()
                            : poor
                            ? lang === 'id' ? 'Saldo kurang' : 'Low cash'
                            : lang === 'id' ? 'Beli' : 'Buy'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}

          {/* 8 PROPERTIES (Strictly Age 18+ w/ Cash Guard + KPR Income Eligibility) */}
          {shopCat === 'property' && (
            !gates.canBuyProperty ? (
              <div className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-2">
                <Lock className="mx-auto h-7 w-7 text-[#8B5CF6]" />
                <span className="inline-flex rounded-full bg-[#F5F3FF] px-3 py-0.5 font-mono text-[10px] font-bold text-[#6D28D9]">
                  {unlockBadgeText(AGE_GATES.PROPERTY_MIN, lang)}
                </span>
                <p className="text-xs text-[#52525B]">
                  {lang === 'id'
                    ? 'Akad properti dan pengajuan KPR bank terbuka mulai Usia 18 dengan penghasilan tetap.'
                    : 'Property deeds and KPR mortgages unlock at Age 18 with verifiable income.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {PROPERTIES_CATALOG.map((prop) => {
                  const dp = Math.round(prop.price * prop.dpPct);
                  const kprMo = prop.kprEligible
                    ? computeKprMonthly(prop.price - dp, prop.kprRateAnnual, prop.kprYears)
                    : 0;
                  const minIncomeKpr = Math.round(kprMo * 2.2);
                  const canCash = life.cash >= prop.price;
                  const canKpr = prop.kprEligible && life.cash >= dp && verifiableMonthlyIncome >= minIncomeKpr;
                  return (
                    <div key={prop.id} className="rounded-2xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-extrabold text-[#18181B]">{prop.name[lang]}</p>
                          <p className="text-[11px] text-[#71717A]">{prop.description[lang]}</p>
                          {prop.rentalMonthlyIncome > 0 && (
                            <p className="mt-0.5 font-mono text-[10px] font-bold tabular-nums text-[#059669]">
                              {lang === 'id' ? 'Sewa pasif' : 'Passive rent'}: +{formatIdr(prop.rentalMonthlyIncome)}/bln
                            </p>
                          )}
                          {prop.kprEligible && verifiableMonthlyIncome < minIncomeKpr && (
                            <p className="mt-0.5 font-mono text-[10px] font-bold tabular-nums text-[#B45309]">
                              {lang === 'id'
                                ? `Syarat KPR: penghasilan min ${formatIdr(minIncomeKpr)}/bln`
                                : `KPR req: income min ${formatIdr(minIncomeKpr)}/mo`}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 font-mono text-xs font-extrabold tabular-nums text-[#18181B]">
                          {formatIdr(prop.price)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={!canCash}
                          onClick={() => buyProperty(prop.id, 'cash')}
                          className="min-h-[44px] flex-1 rounded-xl bg-[#18181B] py-2 text-xs font-bold tabular-nums text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {canCash
                            ? lang === 'id' ? `Tunai (${formatIdr(prop.price)})` : `Cash (${formatIdr(prop.price)})`
                            : insufficientFundsText(lang)}
                        </button>
                        {prop.kprEligible && (
                          <button
                            type="button"
                            disabled={!canKpr}
                            onClick={() => buyProperty(prop.id, 'kpr')}
                            className="min-h-[44px] flex-1 rounded-xl border border-[#3B82F6] bg-[#EFF6FF] py-2 text-xs font-bold tabular-nums text-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            KPR DP {formatIdr(dp)} ({formatIdr(kprMo)}/bln)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* 2 GADGETS (Age 15+ w/ Strict Cash Guard) */}
          {shopCat === 'gadgets' && (
            <div className="space-y-2.5">
              {GADGETS_CATALOG.map((g) => {
                const poor = life.cash < g.price;
                return (
                  <div key={g.kind} className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-4 shadow-2xs">
                    <div>
                      <p className="text-xs font-extrabold text-[#18181B]">{g.name[lang]}</p>
                      <p className="mt-0.5 text-[11px] text-[#52525B]">{g.perkLabel[lang]}</p>
                      {poor && (
                        <p className="mt-0.5 font-mono text-[10px] font-bold text-[#BE123C]">{insufficientFundsText(lang)}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={poor}
                      onClick={() => buyGadget(g.kind)}
                      className="min-h-[44px] shrink-0 rounded-xl bg-[#3B82F6] px-3.5 py-2 font-mono text-xs font-bold tabular-nums text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {formatIdr(g.price)}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: IBUN ASSET MANAGEMENT PORTFOLIO TERMINAL (Strictly Age 18+) */}
      {subTab === 'portfolio' && (
        !gates.canInvest ? (
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-2.5 shadow-2xs">
            <Lock className="mx-auto h-7 w-7 text-[#3B82F6]" />
            <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
              {unlockBadgeText(AGE_GATES.INVESTMENTS_MIN, lang)}
            </span>
            <p className="text-xs text-[#52525B]">
              {lang === 'id'
                ? 'Terminal Portofolio IBUN & Auto-Invest bulanan terbuka saat menginjak Usia 18.'
                : 'IBUN Portfolio Terminal & monthly Auto-Invest unlock at Age 18.'}
            </p>
          </section>
        ) : (
          <div className="space-y-4">
            <section className="rounded-3xl border-[1.5px] border-[#18181B]/15 bg-white p-4 space-y-3 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F1EA] pb-2.5">
                <span className="font-mono text-[11px] font-extrabold tracking-wider text-[#18181B]">
                  IBUN ASSET MANAGEMENT
                </span>
                <div className="flex gap-2 font-mono text-[10px] font-bold tabular-nums">
                  <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[#1D4ED8]">
                    IHSG {life.ihsgIndex.toLocaleString('id-ID')}
                  </span>
                  <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[#047857]">
                    PORTO {formatIdr(nw.investments)}
                  </span>
                  <span className="rounded bg-[#FFFBEB] px-2 py-0.5 text-[#B45309]">
                    INF {life.inflationPct}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px] font-bold">
                {(
                  [
                    { id: 'summary', l: 'F1 RINGKAS' },
                    { id: 'chart', l: 'F2 GRAFIK' },
                    { id: 'alloc', l: 'F3 ALOKASI' },
                    { id: 'news', l: 'F4 BERITA' },
                  ] as const
                ).map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setPortoView(v.id)}
                    className={`min-h-[36px] rounded-lg py-1.5 ${
                      portoView === v.id ? 'bg-[#18181B] text-white' : 'bg-[#FAF8F5] text-[#52525B]'
                    }`}
                  >
                    {v.l}
                  </button>
                ))}
              </div>

              {portoView === 'summary' && (
                <div className="space-y-2">
                  {Object.values(life.holdings).length === 0 ? (
                    <p className="py-4 text-center text-xs text-[#71717A]">
                      {lang === 'id' ? 'Portofolio masih kosong — beli di tab Beli atau aktifkan Auto-Invest di bawah.' : 'Portfolio empty — buy assets in Shop or activate Auto-Invest below.'}
                    </p>
                  ) : (
                    Object.values(life.holdings).map((h) => {
                      const def = INVESTMENT_INSTRUMENTS.find((x) => x.id === h.instrumentId);
                      const pnl = h.currentValue - h.costBasis;
                      const pnlPct = h.costBasis > 0 ? Math.round((pnl / h.costBasis) * 100) : 0;
                      return (
                        <div key={h.instrumentId} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs">
                          <div>
                            <span className="font-mono font-extrabold text-[#18181B]">{def?.ticker}</span>{' '}
                            <span className="text-[#52525B]">{def?.name[lang]}</span>
                          </div>
                          <div className="text-right font-mono tabular-nums">
                            <span className="font-bold text-[#18181B]">{formatIdr(h.currentValue)}</span>
                            <span className={`ml-2 text-[10px] font-bold ${pnl >= 0 ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
                              {pnl >= 0 ? '+' : ''}{pnlPct}%
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {portoView === 'chart' && (
                <div className="rounded-2xl bg-[#FAF8F5] p-3">
                  <p className="mb-2 font-mono text-[10px] font-bold text-[#71717A]">
                    {lang === 'id' ? 'GRAFIK KEKAYAAN BERSIH SEPANJANG USIA' : 'NET WORTH TRAJECTORY'}
                  </p>
                  <svg viewBox="0 0 320 110" className="h-28 w-full">
                    {(() => {
                      const pts = life.netWorthHistory.slice(-24);
                      const vals = pts.map((p) => p.cash + p.investments + p.property + p.otherAssets - p.debt);
                      const maxV = Math.max(10_000_000, ...vals);
                      const minV = Math.min(0, ...vals);
                      const span = Math.max(1, maxV - minV);
                      const d = vals
                        .map((v, i) => {
                          const x = pts.length <= 1 ? 160 : (i / (pts.length - 1)) * 300 + 10;
                          const y = 98 - ((v - minV) / span) * 84;
                          return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                        })
                        .join(' ');
                      return (
                        <>
                          <line x1="10" y1="98" x2="310" y2="98" stroke="#E8E4DC" strokeWidth="1" />
                          <path d={d} fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </>
                      );
                    })()}
                  </svg>
                </div>
              )}

              {portoView === 'alloc' && (
                <div className="space-y-2 text-xs">
                  {(['low', 'medium', 'high', 'very_high'] as RiskTier[]).map((tier) => {
                    const sum = Object.values(life.holdings).reduce((acc, h) => {
                      const def = INVESTMENT_INSTRUMENTS.find((x) => x.id === h.instrumentId);
                      return acc + (def?.risk === tier ? h.currentValue : 0);
                    }, 0);
                    const pct = nw.investments > 0 ? Math.round((sum / nw.investments) * 100) : 0;
                    return (
                      <div key={tier} className="space-y-1">
                        <div className="flex justify-between font-mono text-[11px] tabular-nums">
                          <span className="font-bold text-[#3F3F46]">{RISK_META[tier][lang]}</span>
                          <span>{pct}% ({formatIdr(sum)})</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-[#F4F1EA]">
                          <div className="h-full rounded-full bg-[#3B82F6]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {portoView === 'news' && (
                <div className="space-y-2">
                  {life.news.length === 0 ? (
                    <p className="text-xs text-[#71717A]">{lang === 'id' ? 'Belum ada berita makro terbaru.' : 'No macro bulletins yet.'}</p>
                  ) : (
                    life.news.slice(0, 5).map((n) => (
                      <div key={n.id} className="rounded-xl bg-[#FAF8F5] p-2.5 text-xs">
                        <p className="font-mono text-[10px] font-bold text-[#1D4ED8]">{n.year} · {n.tag[lang]}</p>
                        <p className="font-bold text-[#18181B]">{n.headline[lang]}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </section>

            {/* Recurring Auto-Invest Mandate Form */}
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                  {lang === 'id' ? 'Formulir Pembelian Berkala (Auto-Invest)' : 'Recurring Monthly Auto-Invest'}
                </h3>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#059669]">
                  <input
                    type="checkbox"
                    checked={autoEnabled}
                    onChange={(e) => setAutoEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#10B981]"
                  />
                  {autoEnabled ? 'AKTIF' : 'OFF'}
                </label>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 25_000_000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAutoAmt(amt)}
                    className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-bold tabular-nums ${
                      autoAmt === amt ? 'border-[#18181B] bg-[#18181B] text-white' : 'border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B]'
                    }`}
                  >
                    {formatIdr(amt)}/bln
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'conservative', idL: 'Konservatif', enL: 'Conservative' },
                    { id: 'moderate', idL: 'Moderat', enL: 'Moderate' },
                    { id: 'aggressive', idL: 'Agresif', enL: 'Aggressive' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setAutoProf(p.id)}
                    className={`min-h-[40px] rounded-xl border py-2 text-xs font-bold ${
                      autoProf === p.id ? 'border-[#3B82F6] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-[#E8E4DC] bg-white text-[#52525B]'
                    }`}
                  >
                    {lang === 'id' ? p.idL : p.enL}
                  </button>
                ))}
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]">
                <span>{lang === 'id' ? 'Rebalancing Otomatis Tahunan' : 'Annual Auto-Rebalancing'}</span>
                <input
                  type="checkbox"
                  checked={autoRebal}
                  onChange={(e) => setAutoRebal(e.target.checked)}
                  className="h-4 w-4 accent-[#3B82F6]"
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  updateAutoInvest({
                    enabled: autoEnabled,
                    monthlyAmount: autoAmt,
                    profile: autoProf,
                    autoRebalance: autoRebal,
                    customWeights: life.autoInvest.customWeights,
                  })
                }
                className="min-h-[44px] w-full rounded-2xl bg-[#18181B] py-3 text-xs font-extrabold text-white hover:bg-[#27272A]"
              >
                {lang === 'id' ? 'Tanda Tangani & Simpan Instruksi' : 'Sign & Save Auto-Invest Mandate'}
              </button>
            </section>
          </div>
        )
      )}
    </div>
  );
}
