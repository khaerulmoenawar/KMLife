import { useState } from 'react';
import {
  BarChart3,
  Car,
  Home,
  Laptop,
  LineChart,
  ShoppingBag,
  Wallet,
} from 'lucide-react';
import { Language } from '@/types/story';
import { AutoInvestProfile, LifeState, RiskTier } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { computePayslip } from '@/life/engine';
import { computeNetWorth, formatIdr } from '@/life/format';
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
  const buyInvestment = useLifeStore((s) => s.buyInvestment);
  const sellInvestment = useLifeStore((s) => s.sellInvestment);
  const updateAutoInvest = useLifeStore((s) => s.updateAutoInvest);
  const buyVehicle = useLifeStore((s) => s.buyVehicle);
  const buyProperty = useLifeStore((s) => s.buyProperty);
  const buyGadget = useLifeStore((s) => s.buyGadget);
  const repayDebt = useLifeStore((s) => s.repayDebt);
  const startSimExam = useLifeStore((s) => s.startSimExam);

  const [subTab, setSubTab] = useState<'savings' | 'shop' | 'portfolio'>('savings');
  const [shopCat, setShopCat] = useState<'invest' | 'vehicles' | 'property' | 'gadgets'>('invest');
  const [portoView, setPortoView] = useState<'summary' | 'chart' | 'alloc' | 'news'>('summary');
  const [autoAmt, setAutoAmt] = useState<number>(life.autoInvest.monthlyAmount || 1_000_000);
  const [autoProf, setAutoProf] = useState<AutoInvestProfile>(life.autoInvest.profile);
  const [autoEnabled, setAutoEnabled] = useState<boolean>(life.autoInvest.enabled);
  const [autoRebal, setAutoRebal] = useState<boolean>(life.autoInvest.autoRebalance);

  const nw = computeNetWorth(life);
  const payslip = computePayslip(life);
  const cashRatio = nw.cash + nw.investments > 0 ? Math.round((nw.cash / (nw.cash + nw.investments)) * 100) : 100;

  // 5-Step Financial Roadmap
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

  return (
    <div className="space-y-4">
      {/* 3 Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-1.5 shadow-2xs">
        {[
          { id: 'savings' as const, icon: Wallet, label: lang === 'id' ? 'Tabungan' : 'Savings' },
          { id: 'shop' as const, icon: ShoppingBag, label: lang === 'id' ? 'Beli' : 'Shop' },
          { id: 'portfolio' as const, icon: LineChart, label: lang === 'id' ? 'Portofolio' : 'Portfolio' },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                active ? 'bg-[#18181B] text-white' : 'text-[#52525B] hover:bg-[#FAF8F5]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: SAVINGS (BUKU TABUNGAN) */}
      {subTab === 'savings' && (
        <div className="space-y-4">
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#71717A]">
                  {lang === 'id' ? 'BUKU TABUNGAN' : 'BANK BOOK'} · NO. 8820-{life.birthYear}
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#18181B]">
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
                <p className="mt-0.5 font-mono text-base font-extrabold text-[#18181B]">
                  {formatIdr(nw.total)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] p-3">
                <p className="font-mono text-[10px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'SISA TIAP BULAN' : 'MONTHLY SURPLUS'}
                </p>
                <p className={`mt-0.5 font-mono text-base font-extrabold ${payslip.monthlySurplus >= 0 ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
                  {payslip.monthlySurplus >= 0 ? '+' : ''}{formatIdr(payslip.monthlySurplus)}
                </p>
              </div>
            </div>

            {/* Tunai vs Investasi bar */}
            <div>
              <div className="mb-1 flex justify-between font-mono text-[10px] font-bold text-[#71717A]">
                <span>{lang === 'id' ? 'TUNAI' : 'CASH'} {cashRatio}%</span>
                <span>{lang === 'id' ? 'INVESTASI' : 'INVESTED'} {100 - cashRatio}%</span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
                <div className="bg-[#10B981]" style={{ width: `${cashRatio}%` }} />
                <div className="bg-[#3B82F6]" style={{ width: `${100 - cashRatio}%` }} />
              </div>
            </div>

            {/* Yearly cashflow summary */}
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3 text-center font-mono text-[11px]">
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

          {/* Active Debt Payoff Card (Pinjol / Paylater) */}
          {(life.pinjolDebt > 0 || life.paylaterDebt > 0) && (
            <section className="rounded-3xl border border-[#FECDD3] bg-[#FFF1F2] p-4 space-y-2.5">
              <p className="font-mono text-[10px] font-extrabold uppercase text-[#BE123C]">
                {lang === 'id' ? 'UTANG BERBUNGA AKTIF' : 'ACTIVE HIGH-INTEREST DEBT'}
              </p>
              {life.pinjolDebt > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white p-3">
                  <div>
                    <p className="text-xs font-extrabold text-[#BE123C]">Pinjol (+55%/th)</p>
                    <p className="font-mono text-xs font-bold text-[#18181B]">{formatIdr(life.pinjolDebt)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => repayDebt('pinjol', life.pinjolDebt)}
                    className="rounded-xl bg-[#E11D48] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    {lang === 'id' ? 'Lunasi' : 'Pay Off'}
                  </button>
                </div>
              )}
              {life.paylaterDebt > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white p-3">
                  <div>
                    <p className="text-xs font-extrabold text-[#B45309]">Paylater (+18%/th)</p>
                    <p className="font-mono text-xs font-bold text-[#18181B]">{formatIdr(life.paylaterDebt)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => repayDebt('paylater', life.paylaterDebt)}
                    className="rounded-xl bg-[#D97706] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    {lang === 'id' ? 'Lunasi' : 'Pay Off'}
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Owned Hard Assets */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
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
                      <span className="font-mono font-bold text-[#059669]">{formatIdr(p.marketValue)}</span>
                    </div>
                  );
                })}
                {life.vehicles.map((v) => {
                  const def = VEHICLES_CATALOG.find((x) => x.id === v.vehicleId);
                  return (
                    <div key={v.id} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2">
                      <span className="font-bold text-[#18181B]">{def?.name[lang]}</span>
                      <span className="font-mono text-[#71717A]">{v.boughtYear}</span>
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
        </div>
      )}

      {/* SUB-TAB 2: SHOP (16 Investments, 10 Vehicles, 8 Properties, 2 Gadgets) */}
      {subTab === 'shop' && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'invest', icon: BarChart3, idL: 'Investasi', enL: 'Invest' },
                { id: 'vehicles', icon: Car, idL: 'Kendaraan', enL: 'Vehicles' },
                { id: 'property', icon: Home, idL: 'Properti', enL: 'Property' },
                { id: 'gadgets', icon: Laptop, idL: 'Gadget', enL: 'Gadgets' },
              ] as const
            ).map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setShopCat(c.id)}
                  className={`flex flex-col items-center gap-1 rounded-2xl border py-2.5 text-[11px] font-bold ${
                    shopCat === c.id
                      ? 'border-[#18181B] bg-[#18181B] text-white'
                      : 'border-[#E8E4DC] bg-white text-[#52525B]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {lang === 'id' ? c.idL : c.enL}
                </button>
              );
            })}
          </div>

          {shopCat === 'invest' && (
            <div className="space-y-2.5">
              {INVESTMENT_INSTRUMENTS.map((inst) => {
                const holding = life.holdings[inst.id];
                const mult = life.marketMultipliers[inst.id] ?? 1;
                const riskMeta = RISK_META[inst.risk];
                return (
                  <div key={inst.id} className="rounded-2xl border border-[#E8E4DC] bg-white p-3.5 space-y-2">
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
                      <div className="text-right font-mono text-xs">
                        <p className="font-extrabold text-[#18181B]">
                          {Math.round(mult * 100)}%
                        </p>
                        {holding && holding.currentValue > 0 && (
                          <p className="text-[10px] font-bold text-[#059669]">
                            {formatIdr(holding.currentValue)}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => buyInvestment(inst.id, inst.minBuy)}
                        className="rounded-xl bg-[#10B981] px-3 py-1.5 font-mono text-[11px] font-bold text-white"
                      >
                        +{formatIdr(inst.minBuy)}
                      </button>
                      <button
                        type="button"
                        onClick={() => buyInvestment(inst.id, inst.minBuy * 5)}
                        className="rounded-xl bg-[#059669] px-3 py-1.5 font-mono text-[11px] font-bold text-white"
                      >
                        +{formatIdr(inst.minBuy * 5)}
                      </button>
                      {holding && holding.currentValue > 0 && (
                        <button
                          type="button"
                          onClick={() => sellInvestment(inst.id, holding.currentValue)}
                          className="ml-auto rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3 py-1.5 font-mono text-[11px] font-bold text-[#BE123C]"
                        >
                          {lang === 'id' ? 'Jual Semua' : 'Sell All'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {shopCat === 'vehicles' && (
            <div className="space-y-3">
              <div className="flex gap-2">
                {!life.licenses.simC && life.age >= 17 && (
                  <button
                    type="button"
                    onClick={() => startSimExam('simC')}
                    className="flex-1 rounded-xl border border-[#3B82F6] bg-[#EFF6FF] py-2 text-xs font-bold text-[#1D4ED8]"
                  >
                    {lang === 'id' ? 'Bikin SIM C (Rp 150rb)' : 'Take SIM C (Rp 150k)'}
                  </button>
                )}
                {!life.licenses.simA && life.age >= 17 && (
                  <button
                    type="button"
                    onClick={() => startSimExam('simA')}
                    className="flex-1 rounded-xl border border-[#3B82F6] bg-[#EFF6FF] py-2 text-xs font-bold text-[#1D4ED8]"
                  >
                    {lang === 'id' ? 'Ujian SIM A (Rp 300rb)' : 'Take SIM A (Rp 300k)'}
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {VEHICLES_CATALOG.map((v) => {
                  const hasLic = life.licenses[v.requiresLicense];
                  return (
                    <div key={v.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-3.5">
                      <div>
                        <p className="text-xs font-bold text-[#18181B]">{v.name[lang]}</p>
                        <p className="font-mono text-[10px] text-[#71717A]">
                          {formatIdr(v.price)} · {lang === 'id' ? 'Rawat' : 'Upkeep'} {formatIdr(v.monthlyUpkeep)}/bln · {v.requiresLicense.toUpperCase()}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!hasLic}
                        onClick={() => buyVehicle(v.id)}
                        className="shrink-0 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-40"
                      >
                        {hasLic ? (lang === 'id' ? 'Beli' : 'Buy') : v.requiresLicense.toUpperCase()}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {shopCat === 'property' && (
            <div className="space-y-2.5">
              {PROPERTIES_CATALOG.map((prop) => {
                const dp = Math.round(prop.price * prop.dpPct);
                const kprMo = prop.kprEligible
                  ? computeKprMonthly(prop.price - dp, prop.kprRateAnnual, prop.kprYears)
                  : 0;
                return (
                  <div key={prop.id} className="rounded-2xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-extrabold text-[#18181B]">{prop.name[lang]}</p>
                        <p className="text-[11px] text-[#71717A]">{prop.description[lang]}</p>
                        {prop.rentalMonthlyIncome > 0 && (
                          <p className="mt-0.5 font-mono text-[10px] font-bold text-[#059669]">
                            {lang === 'id' ? 'Sewa pasif' : 'Passive rent'}: +{formatIdr(prop.rentalMonthlyIncome)}/bln
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-xs font-extrabold text-[#18181B]">
                        {formatIdr(prop.price)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => buyProperty(prop.id, 'cash')}
                        className="flex-1 rounded-xl bg-[#18181B] py-2 text-xs font-bold text-white"
                      >
                        {lang === 'id' ? `Tunai (${formatIdr(prop.price)})` : `Cash (${formatIdr(prop.price)})`}
                      </button>
                      {prop.kprEligible && (
                        <button
                          type="button"
                          onClick={() => buyProperty(prop.id, 'kpr')}
                          className="flex-1 rounded-xl border border-[#3B82F6] bg-[#EFF6FF] py-2 text-xs font-bold text-[#1D4ED8]"
                        >
                          KPR DP {formatIdr(dp)} ({formatIdr(kprMo)}/bln)
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {shopCat === 'gadgets' && (
            <div className="space-y-2.5">
              {GADGETS_CATALOG.map((g) => (
                <div key={g.kind} className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-4">
                  <div>
                    <p className="text-xs font-extrabold text-[#18181B]">{g.name[lang]}</p>
                    <p className="mt-0.5 text-[11px] text-[#52525B]">{g.perkLabel[lang]}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => buyGadget(g.kind)}
                    className="shrink-0 rounded-xl bg-[#3B82F6] px-3.5 py-2 font-mono text-xs font-bold text-white"
                  >
                    {formatIdr(g.price)}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: IBUN ASSET MANAGEMENT PORTFOLIO TERMINAL */}
      {subTab === 'portfolio' && (
        <div className="space-y-4">
          <section className="rounded-3xl border-[1.5px] border-[#18181B]/15 bg-white p-4 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F1EA] pb-2.5">
              <span className="font-mono text-[11px] font-extrabold tracking-wider text-[#18181B]">
                IBUN ASSET MANAGEMENT
              </span>
              <div className="flex gap-2 font-mono text-[10px] font-bold">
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
                  className={`rounded-lg py-1.5 ${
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
                        <div className="text-right font-mono">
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
                      <div className="flex justify-between font-mono text-[11px]">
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
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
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
                  className={`rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-bold ${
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
                  className={`rounded-xl border py-2 text-xs font-bold ${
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
              className="w-full rounded-2xl bg-[#18181B] py-3 text-xs font-extrabold text-white hover:bg-[#27272A]"
            >
              {lang === 'id' ? 'Tanda Tangani & Simpan Instruksi' : 'Sign & Save Auto-Invest Mandate'}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
