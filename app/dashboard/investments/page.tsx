'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from '@/components/TopBar';
import { useAnimatedValue } from '@/components/StatCard';
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Gift,
  Landmark,
  LineChart as LineChartIcon,
  Plus,
  RefreshCw,
  ShieldCheck,
  Target,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart as RePieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  InvestmentMonthKey,
  InvestmentTab,
  allocationRows,
  countryExposure,
  currencyExposure,
  dcaConsistency,
  dcaPlan,
  dividendByAsset,
  dividendCalendar,
  dividendGrowth,
  dividendHoldings,
  dividendMonthly,
  goldPurchases,
  goldTrend,
  hedgeMix,
  investmentMonths,
  investmentTabs,
  nextMonthActionPlan,
  overviewAllocation,
  portfolioGrowth,
  portfolioSummary,
  rebalanceActions,
  reviewChecklist,
  reviewConcerns,
  reviewPerformance,
  targetHedgeAllocation,
  topHoldings,
} from '@/data/investments-mock';

const THB = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
const USD = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 });

const tabSubtitles: Record<InvestmentTab, string> = {
  Overview: 'สรุปภาพรวมพอร์ต มูลค่า การเติบโต เงินปันผล และความเสี่ยงหลัก',
  'Asset Allocation': 'เทียบสัดส่วนเป้าหมายกับพอร์ตจริง และดู drift ที่ควรปรับสมดุล',
  'DCA Planner': 'วางแผนซื้อรายเดือนให้ตรงงบและรักษาวินัยการลงทุน',
  'Dividend Income': 'ติดตามกระแสเงินสดจากปันผลและเป้าหมาย passive income',
  'Gold & Hedge': 'ดูทองคำ เงินสด และสินทรัพย์ป้องกันความเสี่ยงในพอร์ต',
  'Portfolio Review': 'ทบทวนพอร์ตประจำเดือน พร้อม checklist และ action plan',
};

/* Currency filter — set by the page on each render, read synchronously by all
   showTHB() displays below so the THB ↔ USD toggle actually changes the data. */
const USD_RATE = 36.5; // 1 USD ≈ 36.5 THB (mock)
let ACTIVE_CURRENCY: 'THB' | 'USD' = 'THB';

function showTHB(value: number) {
  return ACTIVE_CURRENCY === 'USD'
    ? `$${USD.format(value / USD_RATE)}`
    : `${THB.format(value)} THB`;
}

function showUSD(value: number) {
  return `$${USD.format(value)}`;
}

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={`rounded-2xl border border-purple-100/70 bg-white/90 p-4 shadow-[0_12px_32px_rgba(45,35,95,0.06)] backdrop-blur ${className}`}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <h3 className="text-[15px] font-extrabold leading-tight text-[#151a3d]">{title}</h3>
      {subtitle && <p className="mt-1 text-[11px] font-medium leading-snug text-slate-500">{subtitle}</p>}
    </div>
  );
}

function Progress({ value, tone = 'green' }: { value: number; tone?: 'green' | 'purple' | 'blue' | 'orange' | 'red' | 'gold' }) {
  const colors = {
    green: 'from-emerald-500 to-teal-400',
    purple: 'from-purple-600 to-violet-400',
    blue: 'from-blue-500 to-sky-400',
    orange: 'from-amber-500 to-orange-400',
    red: 'from-rose-500 to-red-400',
    gold: 'from-yellow-500 to-amber-400',
  };

  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(value, 100))}%` }}
        transition={{ duration: 0.42, ease: 'easeOut' }}
        className={`h-full rounded-full bg-gradient-to-r ${colors[tone]}`}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone = 'green',
  progress,
}: {
  label: string;
  value: string;
  note: string;
  icon: React.ElementType;
  tone?: 'green' | 'purple' | 'blue' | 'orange' | 'red' | 'gold';
  progress?: number;
}) {
  const toneMap: Record<string, [string, string, string]> = {
    green:  ['#10b981', '#34d399', 'rgba(16,185,129,0.40)'],
    purple: ['#7c3aed', '#a855f7', 'rgba(124,58,237,0.40)'],
    blue:   ['#0ea5e9', '#38bdf8', 'rgba(14,165,233,0.40)'],
    orange: ['#f59e0b', '#fbbf24', 'rgba(245,158,11,0.42)'],
    red:    ['#f43f5e', '#fb7185', 'rgba(244,63,94,0.42)'],
    gold:   ['#eab308', '#facc15', 'rgba(234,179,8,0.42)'],
  };
  const [from, to, glow] = toneMap[tone] ?? toneMap.green;
  const animatedValue = useAnimatedValue(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.34, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, boxShadow: `0 18px 40px ${glow}` }}
      className="vivid-card relative overflow-hidden rounded-2xl p-4"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})`, boxShadow: `0 12px 30px ${glow}` }}
    >
      <span className="spark-dot" style={{ top: 12, right: 14, width: 6, height: 6 }} />
      <span className="spark-dot" style={{ top: 26, right: 26, width: 3.5, height: 3.5, opacity: 0.7 }} />
      <div className="relative flex items-start gap-3">
        <div className="icon-frost flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-sm">
          <Icon size={19} color="#fff" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold text-white/85">{label}</div>
          <div className="stat-num mt-1 text-[21px] font-extrabold leading-none text-white drop-shadow-sm">{animatedValue}</div>
          <div className="mt-2 text-[11px] font-semibold text-white/90">{note}</div>
          {typeof progress === 'number' && (
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(0, Math.min(progress, 100))}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full bg-white/90"
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function MiniMetric({ title, value, note, tone = 'green' }: { title: string; value: string; note: string; tone?: 'green' | 'orange' | 'red' | 'blue' | 'purple' }) {
  const color = tone === 'red' ? 'text-rose-600 bg-rose-50 border-rose-100' : tone === 'orange' ? 'text-orange-600 bg-orange-50 border-orange-100' : tone === 'blue' ? 'text-blue-600 bg-blue-50 border-blue-100' : tone === 'purple' ? 'text-purple-600 bg-purple-50 border-purple-100' : 'text-emerald-600 bg-emerald-50 border-emerald-100';
  return (
    <div className={`rounded-xl border p-3 ${color}`}>
      <div className="text-[10px] font-bold uppercase tracking-wide opacity-80">{title}</div>
      <div className="stat-num mt-1 text-[17px] font-extrabold text-[#151a3d]">{value}</div>
      <div className="mt-1 text-[10px] font-semibold opacity-80">{note}</div>
    </div>
  );
}

function DonutChart({
  data,
  center,
  height = 230,
}: {
  data: { name: string; value: number; color: string }[];
  center: React.ReactNode;
  height?: number;
}) {
  return (
    <div className="relative h-full min-h-[220px]">
      <ResponsiveContainer width="100%" height={height}>
        <RePieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={2}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </RePieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center">{center}</div>
    </div>
  );
}

function Controls({
  month,
  setMonth,
  currency,
  setCurrency,
  risk,
  setRisk,
  onReset,
  primaryLabel,
  onPrimary,
}: {
  month: InvestmentMonthKey;
  setMonth: (month: InvestmentMonthKey) => void;
  currency: 'THB' | 'USD';
  setCurrency: (c: 'THB' | 'USD') => void;
  risk: string;
  setRisk: (r: string) => void;
  onReset: () => void;
  primaryLabel: string;
  onPrimary: () => void;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <select
        value={currency}
        onChange={(event) => setCurrency(event.target.value as 'THB' | 'USD')}
        className="h-10 min-w-[150px] rounded-xl border border-purple-100 bg-white px-3 text-[12px] font-bold text-slate-700 outline-none focus:border-purple-300"
      >
        <option value="THB">THB</option>
        <option value="USD">USD</option>
      </select>
      <select
        value={month}
        onChange={(event) => setMonth(event.target.value as InvestmentMonthKey)}
        className="h-10 min-w-[170px] rounded-xl border border-purple-100 bg-white px-3 text-[12px] font-bold text-slate-700 outline-none focus:border-purple-300"
      >
        {investmentMonths.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
      </select>
      <select
        value={risk}
        onChange={(event) => setRisk(event.target.value)}
        className="h-10 min-w-[160px] rounded-xl border border-purple-100 bg-white px-3 text-[12px] font-bold text-slate-700 outline-none focus:border-purple-300"
      >
        <option value="Moderate">Moderate Risk</option>
        <option value="Balanced">Balanced</option>
        <option value="Growth">Growth</option>
      </select>
      <button onClick={onReset} className="h-10 rounded-xl border border-purple-100 bg-white px-4 text-[12px] font-bold text-slate-600 transition hover:border-purple-300 hover:text-purple-700">
        <RefreshCw size={14} className="mr-1 inline" />
        Reset
      </button>
      <button onClick={onPrimary} className="ml-auto h-10 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-4 text-[12px] font-extrabold text-white shadow-[0_10px_24px_rgba(124,58,237,0.18)] transition hover:-translate-y-0.5">
        <Plus size={14} className="mr-1 inline" />
        {primaryLabel}
      </button>
    </div>
  );
}

function OverviewTab({ showToast, risk }: { showToast: (message: string) => void; risk: string }) {
  const riskTone = risk === 'Growth' ? 'orange' : risk === 'Balanced' ? 'green' : 'blue';
  const riskNote = risk === 'Growth' ? 'รับความเสี่ยงสูงขึ้น' : risk === 'Balanced' ? 'สมดุลเสี่ยง/ผลตอบแทน' : 'เหมาะสมกับเป้าหมาย';
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Portfolio Value" value={showTHB(portfolioSummary.portfolioValue)} note="+3.42% vs Apr" icon={TrendingUp} tone="green" />
        <StatCard label="Total Invested" value={showTHB(portfolioSummary.totalInvested)} note="Total contributions" icon={Wallet} tone="purple" />
        <StatCard label="Unrealized Gain" value={showTHB(portfolioSummary.unrealizedGain)} note="+12.27% total return" icon={LineChartIcon} tone="green" />
        <StatCard label="Dividend YTD" value={showTHB(portfolioSummary.dividendYtd)} note="+14.58% vs YTD 2025" icon={Gift} tone="blue" />
        <StatCard label="DCA Completion" value={`${portfolioSummary.dcaCompletion}%`} note={`${portfolioSummary.dcaMonthsDone} of ${portfolioSummary.dcaMonthsTotal} months`} icon={Target} tone="green" progress={portfolioSummary.dcaCompletion} />
        <StatCard label="Risk Level" value={risk} note={riskNote} icon={ShieldCheck} tone={riskTone} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-6">
          <SectionTitle title="Portfolio Growth (THB)" subtitle="มูลค่าพอร์ตเทียบกับเงินลงทุนสะสม Jan-May" />
          <div className="h-[275px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioGrowth}>
                <defs>
                  <linearGradient id="growthGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.26} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.10)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000000}M`} />
                <Tooltip formatter={(value: number) => showTHB(value)} />
                <Legend />
                <Area dataKey="portfolio" name="Portfolio Value" type="monotone" stroke="#10b981" strokeWidth={2.4} fill="url(#growthGreen)" />
                <Line dataKey="invested" name="Total Invested" type="monotone" stroke="#64748b" strokeDasharray="5 5" strokeWidth={1.8} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="xl:col-span-4">
          <SectionTitle title="Asset Allocation" subtitle="สัดส่วนสินทรัพย์หลักของพอร์ต" />
          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_150px]">
            <DonutChart
              data={overviewAllocation}
              center={<div><div className="stat-num text-[14px] font-extrabold text-slate-900">{showTHB(portfolioSummary.portfolioValue)}</div></div>}
            />
            <div className="space-y-2 text-[11px]">
              {overviewAllocation.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-slate-600"><span className="h-2 w-2 rounded-full" style={{ background: item.color }} />{item.name}</span>
                  <span className="font-extrabold text-slate-800">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-2">
          <Panel>
            <SectionTitle title="Rebalance Alert" subtitle="มี drift เกินกรอบใน 2 หมวด" />
            <div className="space-y-2 text-[11px] font-semibold text-slate-600">
              <div className="flex justify-between"><span>Equity (Global)</span><span className="text-rose-500">+6.1%</span></div>
              <div className="flex justify-between"><span>Cash</span><span className="text-emerald-600">-1.8%</span></div>
            </div>
            <button onClick={() => showToast('Rebalance detail opened')} className="mt-4 h-9 w-full rounded-xl border border-emerald-100 bg-emerald-50 text-[11px] font-extrabold text-emerald-700">
              ดูรายละเอียดและปรับพอร์ต <ArrowRight size={13} className="ml-1 inline" />
            </button>
          </Panel>
          <Panel>
            <SectionTitle title="Investment Insights" subtitle="พอร์ตยังเติบโตจาก DCA และ ETF หลัก" />
            <div className="h-16">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={portfolioGrowth}>
                  <Line dataKey="gain" type="monotone" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-7">
          <SectionTitle title="Top Holdings" subtitle="สินทรัพย์หลักที่ขับเคลื่อนผลตอบแทน" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-extrabold uppercase tracking-wide text-slate-400">
                  <th className="pb-2">Asset</th><th className="pb-2">Type</th><th className="pb-2">Value</th><th className="pb-2">Weight</th><th className="pb-2">Unrealized Gain</th><th className="pb-2">YTD Dividend</th>
                </tr>
              </thead>
              <tbody>
                {topHoldings.map((item) => (
                  <tr key={item.asset} className="border-b border-slate-50 text-[11px]">
                    <td className="py-2 font-extrabold text-slate-900">{item.asset}</td>
                    <td className="py-2 font-semibold text-slate-500">{item.type}</td>
                    <td className="py-2 font-bold text-slate-800">{THB.format(item.value)}</td>
                    <td className="py-2 font-bold text-slate-800">{item.weight}%</td>
                    <td className="py-2 font-bold text-emerald-600">+{THB.format(item.unrealized)} (+{item.unrealizedPct}%)</td>
                    <td className="py-2 font-bold text-slate-800">{THB.format(item.dividend)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel className="xl:col-span-2">
          <SectionTitle title="DCA This Month" subtitle="สถานะแผนซื้อประจำเดือน" />
          <div className="stat-num text-[24px] font-extrabold text-slate-900">{showTHB(portfolioSummary.dcaThisMonth.budget)}</div>
          <div className="mt-4"><Progress value={portfolioSummary.dcaCompletion} /></div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
            <MiniMetric title="Paid" value={showTHB(portfolioSummary.dcaThisMonth.paid)} note="จ่ายแล้ว" />
            <MiniMetric title="Remain" value={showTHB(portfolioSummary.dcaThisMonth.remaining)} note="คงเหลือ" tone="blue" />
          </div>
          <button onClick={() => showToast('DCA plan opened')} className="mt-4 h-9 w-full rounded-xl border border-purple-100 bg-purple-50 text-[11px] font-extrabold text-purple-700">ดูแผน DCA</button>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="What This Tab Means" subtitle="ภาพรวมพอร์ตลงทุนทั้งหมด" />
          <p className="text-[12px] leading-relaxed text-slate-600">
            ใช้ดูมูลค่าพอร์ต ผลตอบแทน เงินปันผล ความเสี่ยง และสถานะ DCA เพื่อให้ตัดสินใจลงทุนได้เป็นระบบขึ้น.
          </p>
          <button onClick={() => showToast('Investment guide opened')} className="mt-4 h-9 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 text-[11px] font-extrabold text-white">อ่านเพิ่มเติม</button>
        </Panel>
      </div>
    </div>
  );
}

function AllocationTab({ showToast }: { showToast: (message: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Target Match" value="91%" note="+4% vs Apr" icon={Target} tone="green" />
        <StatCard label="Current Drift" value="3.8%" note="+0.6% vs Apr" icon={LineChartIcon} tone="orange" />
        <StatCard label="Equity Exposure" value="62.5%" note="Within Policy" icon={TrendingUp} tone="green" />
        <StatCard label="Defensive Assets" value="31.0%" note="Within Policy" icon={ShieldCheck} tone="blue" />
        <StatCard label="Gold Weight" value="6.5%" note="Within Policy" icon={Landmark} tone="gold" />
        <StatCard label="Rebalance Status" value="On Track" note="Last plan: 1 May 2026" icon={RefreshCw} tone="purple" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-4">
          <SectionTitle title="Current vs Target Allocation" subtitle="รวมสัดส่วนเป้าหมายและพอร์ตจริง" />
          <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_210px]">
            <DonutChart
              data={allocationRows.map((item) => ({ name: item.assetClass, value: item.current, color: item.color }))}
              center={<div><div className="text-[10px] font-bold text-slate-500">Total</div><div className="stat-num text-[24px] font-extrabold text-slate-900">100%</div></div>}
            />
            <div className="space-y-2 text-[11px]">
              {allocationRows.map((item) => (
                <div key={item.assetClass} className="grid grid-cols-[1fr_44px_44px_44px] gap-1">
                  <span className="font-semibold text-slate-600">{item.assetClass}</span>
                  <span>{item.target}%</span><span>{item.current}%</span>
                  <span className={item.drift > 0 ? 'text-emerald-600' : item.drift < 0 ? 'text-rose-500' : 'text-slate-500'}>{item.drift > 0 ? '+' : ''}{item.drift}%</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Target vs Current (%)" subtitle="เทียบ allocation แบบ bar chart" />
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={allocationRows} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.08)" />
                <XAxis type="number" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="assetClass" type="category" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={82} />
                <Tooltip />
                <Legend />
                <Bar dataKey="target" name="Target" fill="#c4b5fd" radius={[0, 8, 8, 0]} />
                <Bar dataKey="current" name="Current" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-2">
          <SectionTitle title="Country Exposure" subtitle="Top 5 ภูมิภาคหลัก" />
          <div className="space-y-3">
            {countryExposure.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex justify-between text-[11px] font-bold text-slate-600"><span>{item.name}</span><span>{item.value}%</span></div>
                <Progress value={item.value} tone={item.name === 'Others' ? 'purple' : 'green'} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Currency Exposure" subtitle="สกุลเงินที่พอร์ตถืออยู่" />
          <div className="space-y-3">
            {currencyExposure.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex justify-between text-[11px] font-bold text-slate-600"><span>{item.name}</span><span>{item.value}%</span></div>
                <Progress value={item.value} tone={item.name === 'USD' ? 'green' : 'blue'} />
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <Panel>
          <SectionTitle title="Allocation Drift Table" subtitle="สถานะน้ำหนักรายสินทรัพย์" />
          <div className="space-y-2">
            {allocationRows.map((item) => (
              <div key={item.assetClass} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2 text-[11px]">
                <span className="font-extrabold text-slate-800">{item.assetClass}</span>
                <span className="font-bold text-slate-500">{item.current}%</span>
                <span className={item.status === 'Overweight' ? 'rounded-full bg-rose-50 px-2 py-1 font-bold text-rose-500' : item.status === 'Underweight' ? 'rounded-full bg-emerald-50 px-2 py-1 font-bold text-emerald-600' : 'rounded-full bg-slate-100 px-2 py-1 font-bold text-slate-500'}>{item.status}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <SectionTitle title="Rebalance Recommendation" subtitle="คำแนะนำปรับสัดส่วน" />
          <div className="space-y-2">
            {rebalanceActions.map((item) => (
              <div key={item.action} className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                <span>{item.action}</span>
                <span className={item.amount < 0 ? 'text-rose-500' : item.amount > 0 ? 'text-emerald-600' : 'text-slate-400'}>{item.amount === 0 ? '-' : showTHB(item.amount)}</span>
              </div>
            ))}
          </div>
          <button onClick={() => showToast('Rebalance plan saved')} className="mt-4 h-9 w-full rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 text-[11px] font-extrabold text-white">Save Rebalance Plan</button>
        </Panel>
        <Panel>
          <SectionTitle title="What This Tab Means" subtitle="Target, current, drift และ rebalance" />
          <p className="text-[12px] leading-relaxed text-slate-600">ใช้ดูว่าสัดส่วนพอร์ตยังอยู่ในกรอบเป้าหมายหรือไม่ และควรโยกเงินส่วนไหนเพื่อคุมความเสี่ยง.</p>
        </Panel>
        <Panel>
          <SectionTitle title="Allocation Insights" subtitle="ข้อสังเกตสำคัญ" />
          {['Equity สูงกว่าเป้าหมายเล็กน้อย', 'Fixed Income ต่ำกว่าเป้า', 'Gold ยังอยู่ในกรอบนโยบาย', 'Diversification ครอบคลุมดี'].map((text) => (
            <div key={text} className="mb-2 flex gap-2 text-[12px] font-semibold text-slate-600"><CheckCircle2 size={15} className="text-emerald-500" />{text}</div>
          ))}
          <button onClick={() => showToast('Allocation insight opened')} className="mt-2 text-[11px] font-extrabold text-purple-600">ดู insight ทั้งหมด</button>
        </Panel>
      </div>
    </div>
  );
}

function DcaPlannerTab({ showToast }: { showToast: (message: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Monthly Budget" value="฿10,000" note="+10.0% จากเดือนที่แล้ว" icon={Wallet} tone="green" />
        <StatCard label="DCA Completion" value="83%" note="ครบ 5 จาก 6 แผน" icon={Target} tone="green" progress={83} />
        <StatCard label="Missed Months" value="1" note="พลาดเดือนล่าสุด: May" icon={CalendarDays} tone="red" />
        <StatCard label="Auto Allocation" value="On" note="ตามเป้าหมายที่ตั้งไว้" icon={RefreshCw} tone="green" />
        <StatCard label="Next Buy Date" value="10 Jun 2026" note="อีก 2 วัน" icon={CalendarDays} tone="blue" />
        <StatCard label="Portfolio Alignment" value="85%" note="ใกล้เคียงเป้าหมาย" icon={LineChartIcon} tone="purple" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-4">
          <SectionTitle title="Monthly DCA Plan" subtitle="การเฉลี่ยซื้อรายเดือน" />
          <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_230px]">
            <DonutChart
              data={dcaPlan.map((item) => ({ name: item.asset, value: item.weight, color: item.color }))}
              center={<div><div className="text-[10px] font-bold text-slate-500">Total</div><div className="stat-num text-[22px] font-extrabold text-slate-900">฿10,000</div></div>}
            />
            <div className="space-y-2 text-[11px]">
              {dcaPlan.map((item) => (
                <div key={item.ticker} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-slate-600"><span className="h-2 w-2 rounded-full" style={{ background: item.color }} />{item.asset}</span>
                  <span className="font-extrabold text-slate-800">฿{item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="DCA Calendar" subtitle="ตารางการซื้อเดือน June 2026" />
          <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <div key={day} className="py-1 font-bold text-slate-400">{day}</div>)}
            {Array.from({ length: 35 }, (_, index) => {
              const day = index - 1;
              const active = day === 10;
              const planned = [12, 15, 19, 20, 21, 22].includes(day);
              return (
                <button
                  key={index}
                  onClick={() => showToast(active ? 'DCA buy day selected' : 'Calendar day selected')}
                  className={`h-8 rounded-lg font-bold transition ${active ? 'bg-emerald-500 text-white shadow-md' : planned ? 'bg-emerald-50 text-emerald-700' : day > 0 && day < 31 ? 'text-slate-600 hover:bg-purple-50' : 'text-slate-300'}`}
                >
                  {day > 0 && day <= 30 ? day : ''}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex gap-4 text-[11px] font-semibold text-slate-500">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />ลงทุนแล้ว</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full border border-emerald-500" />กำหนด</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full border border-rose-500" />พลาดแผน</span>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="Suggested Buy This Month" subtitle="คำแนะนำซื้อวันที่ 10 Jun 2026" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[430px] text-left">
              <thead className="text-[10px] uppercase text-slate-400"><tr><th className="pb-2">Asset</th><th className="pb-2">Ticker</th><th className="pb-2">Amount</th><th className="pb-2">Action</th></tr></thead>
              <tbody>
                {dcaPlan.map((item) => (
                  <tr key={item.ticker} className="border-b border-slate-50 text-[11px]">
                    <td className="py-2 font-bold text-slate-800">{item.asset}</td><td className="py-2 text-slate-500">{item.ticker}</td><td className="py-2 font-bold">฿{item.amount.toLocaleString()}</td>
                    <td className="py-2"><button onClick={() => showToast(`Buy order prepared: ${item.ticker}`)} className="rounded-lg bg-emerald-500 px-2 py-1 text-[10px] font-bold text-white">Buy</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-4">
          <SectionTitle title="Target Alignment After DCA" subtitle="สัดส่วนหลังทำ DCA ตามแผน" />
          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dcaPlan} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="asset" type="category" width={100} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="weight" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="DCA Consistency Trend" subtitle="อัตราทำตามแผนย้อนหลัง" />
          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dcaConsistency}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.08)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip />
                <Line dataKey="completion" type="monotone" stroke="#16a34a" strokeWidth={2.4} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="DCA Insights" subtitle="สิ่งที่ควรรักษาและปรับปรุง" />
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3 xl:grid-cols-1">
            {['ลงทุนอย่างสม่ำเสมอช่วยลดความผันผวน', 'รักษาวินัยต่อเนื่องใกล้เป้าหมาย', 'ใกล้เป้าหมายมากขึ้นหลัง DCA'].map((item, index) => (
              <div key={item} className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-[12px] font-semibold text-emerald-800">
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-600">{index + 1}</span>{item}
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function DividendTab({ showToast }: { showToast: (message: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Dividend YTD" value={showUSD(4386.72)} note="+18.6% vs 2025 YTD" icon={Gift} tone="green" />
        <StatCard label="Forward Yield" value="3.72%" note="Weighted average" icon={Target} tone="green" />
        <StatCard label="Yield on Cost" value="5.48%" note="Total portfolio" icon={LineChartIcon} tone="purple" />
        <StatCard label="Next Payout" value={showUSD(126.45)} note="In 5 days" icon={CalendarDays} tone="orange" />
        <StatCard label="Annual Goal Progress" value="36.6%" note="$4,386.72 / $12,000" icon={Target} tone="green" progress={36.6} />
        <StatCard label="Dividend Growth" value="+14.2%" note="vs 2025" icon={TrendingUp} tone="green" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-4">
          <SectionTitle title="Dividend Income Trend" subtitle="รายได้ปันผลรายเดือน" />
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dividendMonthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.08)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value: number) => showUSD(value)} />
                <Bar dataKey="income" fill="#16a34a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Dividend Calendar" subtitle="รายการปันผลที่กำลังจะเข้า" />
          <div className="space-y-2">
            {dividendCalendar.map((item) => (
              <button key={item.ticker} onClick={() => showToast(`${item.ticker} payout detail opened`)} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2 text-left">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-black text-emerald-700">{item.ticker.slice(0, 2)}</div>
                <div className="min-w-0 flex-1"><div className="truncate text-[11px] font-extrabold text-slate-800">{item.asset}</div><div className="text-[10px] text-slate-500">{item.date}</div></div>
                <div className="text-[11px] font-bold text-slate-900">{showUSD(item.amount)}</div>
              </button>
            ))}
          </div>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Dividend by Asset" subtitle="แหล่งรายได้ปันผล" />
          <DonutChart
            data={dividendByAsset}
            center={<div><div className="stat-num text-[18px] font-extrabold text-slate-900">$4,386.72</div><div className="text-[10px] font-bold text-slate-500">YTD</div></div>}
          />
        </Panel>
        <Panel className="xl:col-span-2">
          <SectionTitle title="Passive Income Goal" subtitle="เป้าหมายรายได้ประจำปี" />
          <div className="stat-num text-[30px] font-extrabold text-emerald-600">36.6%</div>
          <div className="mt-3"><Progress value={36.6} /></div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
            <MiniMetric title="Monthly Target" value="$1,000" note="เป้าหมาย" tone="blue" />
            <MiniMetric title="Monthly Avg" value="$731.12" note="YTD" />
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-6">
          <SectionTitle title="Top Dividend Holdings" subtitle="หุ้นและกองทุนที่สร้างเงินปันผลหลัก" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="text-[10px] uppercase text-slate-400"><tr><th className="pb-2">Asset</th><th className="pb-2">Ticker</th><th className="pb-2">Sector</th><th className="pb-2">Weight</th><th className="pb-2">Yield</th><th className="pb-2">YTD</th><th className="pb-2">YoY</th></tr></thead>
              <tbody>
                {dividendHoldings.map((item) => (
                  <tr key={item.ticker} className="border-b border-slate-50 text-[11px]">
                    <td className="py-2 font-bold text-slate-900">{item.asset}</td><td>{item.ticker}</td><td>{item.sector}</td><td>{item.weight}%</td><td>{item.yield}%</td><td>{showUSD(item.ytd)}</td><td className="font-bold text-emerald-600">+{item.yoy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Dividend Growth (YoY)" subtitle="การเติบโตของรายได้ปันผล" />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dividendGrowth}>
                <defs><linearGradient id="divGrowth" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16a34a" stopOpacity={0.26} /><stop offset="95%" stopColor="#16a34a" stopOpacity={0.02} /></linearGradient></defs>
                <XAxis dataKey="year" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value: number) => showUSD(value)} />
                <Area dataKey="income" type="monotone" stroke="#16a34a" fill="url(#divGrowth)" strokeWidth={2.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="text-right text-[13px] font-extrabold text-emerald-600">CAGR 15.3%</div>
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Dividend Insights" subtitle="ข้อสังเกตสำหรับรายได้ระยะยาว" />
          {['คุณมีอัตราเงินปันผลเฉลี่ยดี', 'กลุ่ม Consumer Staples สม่ำเสมอ', 'พิจารณาเพิ่ม REITs เพื่อกระแสเงินสด', 'มุ่งเน้น Dividend Growth อย่างต่อเนื่อง'].map((item) => (
            <div key={item} className="mb-2 flex gap-2 text-[12px] font-semibold text-slate-600"><CheckCircle2 size={15} className="text-emerald-500" />{item}</div>
          ))}
          <button onClick={() => showToast('Dividend added')} className="mt-3 h-9 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[11px] font-extrabold text-white">Add Dividend</button>
        </Panel>
      </div>
    </div>
  );
}

function GoldHedgeTab({ showToast }: { showToast: (message: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Gold Value" value={showTHB(83245.6)} note="+11,430 (+1.61%)" icon={Landmark} tone="gold" />
        <StatCard label="Gold Weight" value="9.24%" note="vs Target 10.00%" icon={Target} tone="gold" progress={92.4} />
        <StatCard label="Gold Gain (MTD)" value="+฿18,420" note="+6.01% vs last month" icon={TrendingUp} tone="green" />
        <StatCard label="Hedge Score" value="78/100" note="Good" icon={ShieldCheck} tone="blue" />
        <StatCard label="Gold DCA (YTD)" value="฿90,000" note="Avg. ฿15,000 / เดือน" icon={CalendarDays} tone="gold" />
        <StatCard label="Inflation Protection" value="High" note="Score 82 / 100" icon={ShieldCheck} tone="green" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-4">
          <SectionTitle title="Gold Allocation Trend" subtitle="น้ำหนักทองเทียบเป้าหมาย" />
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={goldTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.08)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line dataKey="weight" name="Gold Weight" type="monotone" stroke="#16a34a" strokeWidth={2.4} />
                <Line dataKey="target" name="Target" type="monotone" stroke="#10b981" strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="Gold vs Portfolio Drawdown" subtitle="ทองช่วยลด drawdown พอร์ต" />
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={goldTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.08)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line dataKey="portfolioDrawdown" name="Portfolio Drawdown" type="monotone" stroke="#ef4444" strokeWidth={2.1} />
                <Line dataKey="goldDrawdown" name="Gold Drawdown" type="monotone" stroke="#16a34a" strokeWidth={2.1} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="Hedge Mix" subtitle="สินทรัพย์ป้องกันความเสี่ยง" />
          <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_160px]">
            <DonutChart
              data={hedgeMix}
              center={<div><div className="text-[10px] font-bold text-slate-500">Hedge Mix</div><div className="stat-num text-[22px] font-extrabold text-slate-900">35.6%</div></div>}
            />
            <div className="space-y-2 text-[11px]">
              {hedgeMix.map((item) => <div key={item.name} className="flex justify-between"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: item.color }} />{item.name}</span><b>{item.value}%</b></div>)}
            </div>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-6">
          <SectionTitle title="Gold Purchase Log" subtitle="ประวัติการซื้อทอง" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-[11px]">
              <thead className="text-[10px] uppercase text-slate-400"><tr><th className="pb-2">Date</th><th>Type</th><th>Product</th><th>Amount</th><th>Gold Price</th><th>Impact</th><th>Notes</th></tr></thead>
              <tbody>
                {goldPurchases.map((item) => (
                  <tr key={`${item.date}-${item.price}`} className="border-b border-slate-50">
                    <td className="py-2 font-bold">{item.date}</td><td><span className="rounded-full bg-emerald-50 px-2 py-1 font-bold text-emerald-600">{item.type}</span></td><td>{item.product}</td><td>{showTHB(item.amount)}</td><td>{THB.format(item.price)}</td><td className="font-bold text-emerald-600">+{item.impact}%</td><td>{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="Target vs Current Hedge Allocation" subtitle="เปรียบเทียบสินทรัพย์กันชน" />
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={targetHedgeAllocation}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="target" fill="#cbd5e1" radius={[8, 8, 0, 0]} />
                <Bar dataKey="current" fill="#16a34a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="xl:col-span-2">
          <SectionTitle title="Hedge Insights" subtitle="ข้อสังเกตสำคัญ" />
          {['ทองคำอยู่ในโซนปลายเป้าหมาย', 'กระจายสินทรัพย์กันชนได้ดี', 'รักษาสัดส่วนทองที่ 8-12%'].map((item) => <div key={item} className="mb-2 flex gap-2 text-[12px] font-semibold text-slate-600"><CheckCircle2 size={15} className="text-emerald-500" />{item}</div>)}
          <button onClick={() => showToast('Gold purchase form opened')} className="mt-3 h-9 w-full rounded-xl bg-gradient-to-r from-yellow-500 to-amber-400 text-[11px] font-extrabold text-white">Add Gold Purchase</button>
        </Panel>
      </div>
    </div>
  );
}

function PortfolioReviewTab({ showToast }: { showToast: (message: string) => void }) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => Object.fromEntries(reviewChecklist.map((item) => [item, true])));
  const completed = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Review Score" value="84/100" note="+6 pts จากเดือนที่แล้ว" icon={Target} tone="green" />
        <StatCard label="Rebalance Status" value="On Track" note="Threshold ±5%" icon={RefreshCw} tone="purple" />
        <StatCard label="DCA Completion" value="92%" note="9,200 / 10,000 THB" icon={CalendarDays} tone="green" progress={92} />
        <StatCard label="Dividend Goal" value="102%" note="6,120 / 6,000 THB" icon={Gift} tone="green" />
        <StatCard label="Risk Alignment" value="Good" note="Risk Score 4.2/10" icon={ShieldCheck} tone="blue" />
        <StatCard label="Next Review" value="15 Jun 2026" note="อีก 21 วัน" icon={CalendarDays} tone="orange" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-3">
          <SectionTitle title="Monthly Review Checklist" subtitle="รายการที่ควรเช็คทุกเดือน" />
          <div className="space-y-2">
            {reviewChecklist.map((item) => (
              <button key={item} onClick={() => setChecked((prev) => ({ ...prev, [item]: !prev[item] }))} className="flex w-full items-center gap-2 text-left text-[12px] font-semibold text-slate-600">
                {checked[item] ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Circle size={16} className="text-slate-300" />}
                {item}
              </button>
            ))}
          </div>
          <div className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-700">ครบถ้วน {completed} / 5 รายการ</div>
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="Portfolio Drift Summary" subtitle="สรุป drift ต่อเป้าหมาย" />
          <div className="space-y-2">
            {allocationRows.slice(0, 5).map((item) => (
              <div key={item.assetClass} className="grid grid-cols-[1fr_48px_48px_48px] gap-2 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2 text-[11px]">
                <span className="font-bold text-slate-800">{item.assetClass}</span><span>{item.target}%</span><span>{item.current}%</span><span className={item.drift > 0 ? 'text-emerald-600' : item.drift < 0 ? 'text-rose-500' : 'text-slate-500'}>{item.drift > 0 ? '+' : ''}{item.drift}%</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel className="xl:col-span-5">
          <SectionTitle title="Performance vs Goal" subtitle="ผลตอบแทนเทียบเป้าหมายสะสม" />
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reviewPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,191,0.08)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Line dataKey="portfolio" name="Portfolio" type="monotone" stroke="#16a34a" strokeWidth={2.4} />
                <Line dataKey="goal" name="Goal" type="monotone" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={1.8} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-3">
          <SectionTitle title="Rule Compliance" subtitle="กรอบนโยบายการลงทุน" />
          {['สัดส่วนสินทรัพย์อยู่ในเกณฑ์ ±5%', 'เงินสดคงเหลือขั้นต่ำ 3%', 'ไม่เกิน 20% ในหุ้นรายตัว', 'DCA ตามแผนการลงทุน', 'ไม่ลงทุนในสินทรัพย์เสี่ยงเกินไป'].map((item) => <div key={item} className="mb-2 flex items-center justify-between text-[12px] font-semibold text-slate-600"><span>{item}</span><span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">ผ่าน</span></div>)}
        </Panel>
        <Panel className="xl:col-span-4">
          <SectionTitle title="Review Notes" subtitle="May 2026" />
          <ul className="space-y-2 text-[12px] leading-relaxed text-slate-600">
            <li>ตลาดหุ้นสหรัฐฟื้นตัวต่อเนื่องจากความชัดเจนเรื่องดอกเบี้ย.</li>
            <li>Bond Yield ลดลง ทำให้ราคาพันธบัตรปรับตัวดีขึ้น.</li>
            <li>สัดส่วนหุ้นไทยเกินเป้าหมายจากการปรับขึ้นของตลาด.</li>
            <li>เพิ่มเงินลงทุน DCA 1,000 THB ในเดือนถัดไป.</li>
          </ul>
          <button onClick={() => showToast('Review note editor opened')} className="mt-4 rounded-xl bg-emerald-50 px-4 py-2 text-[11px] font-extrabold text-emerald-700">Edit Note</button>
        </Panel>
        <Panel className="xl:col-span-2">
          <SectionTitle title="Top Concerns" subtitle="จุดที่ควรติดตาม" />
          {reviewConcerns.map((item) => <div key={item.title} className="mb-3 text-[12px]"><div className="flex gap-2 font-extrabold text-rose-500"><AlertTriangle size={15} />{item.title}</div><div className="mt-1 text-slate-500">{item.detail}</div></div>)}
        </Panel>
        <Panel className="xl:col-span-3">
          <SectionTitle title="Action Plan for Next Month" subtitle="สิ่งที่ต้องทำต่อ" />
          {nextMonthActionPlan.map((item, index) => <div key={item} className="mb-2 flex gap-2 text-[12px] font-semibold text-slate-600">{index < 3 ? <CheckCircle2 size={15} className="text-emerald-500" /> : <Circle size={15} className="text-slate-400" />}{item}</div>)}
          <button onClick={() => showToast('Portfolio review saved')} className="mt-3 h-9 w-full rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 text-[11px] font-extrabold text-white">Save Review</button>
        </Panel>
      </div>
    </div>
  );
}

export default function InvestmentsPage() {
  const [activeTab, setActiveTab] = useState<InvestmentTab>('Overview');
  const [selectedMonth, setSelectedMonth] = useState<InvestmentMonthKey>('2026-05');
  const [currency, setCurrency] = useState<'THB' | 'USD'>('THB');
  const [risk, setRisk] = useState('Moderate');
  const [toast, setToast] = useState('');

  // Sync the active currency so every showTHB() below formats in the chosen unit
  ACTIVE_CURRENCY = currency;

  const selectedGrowth = useMemo(() => portfolioGrowth.find((item) => item.month === investmentMonths.find((month) => month.key === selectedMonth)?.short) ?? portfolioGrowth.at(-1), [selectedMonth]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 1800);
  };

  return (
    <div className="investment-premium min-w-0" style={{ fontFamily: 'var(--font-sans)' }}>
      <TopBar title="Investments" subtitle="วางแผนพอร์ต DCA เงินปันผล และการป้องกันความเสี่ยงให้เป็นระบบ" />

      <div className="mb-4 overflow-x-auto rounded-2xl border border-purple-100/70 bg-white/80 p-2 shadow-sm">
        <div className="flex min-w-max items-center gap-2">
          {investmentTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`h-10 rounded-xl px-4 text-[12px] font-extrabold transition ${
                activeTab === tab
                  ? 'bg-purple-100 text-purple-700 shadow-[inset_0_-2px_0_rgba(124,58,237,0.45)]'
                  : 'text-slate-500 hover:bg-purple-50 hover:text-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 rounded-2xl border border-purple-100/70 bg-white/70 p-4 shadow-sm">
        <div className="flex flex-wrap items-end gap-3">
          <div className="mr-auto">
            <h2 className="text-[24px] font-extrabold leading-tight tracking-[-0.03em] text-[#151a3d]">{activeTab === 'Overview' ? 'Investment Portfolio Planner' : activeTab}</h2>
            <p className="mt-1 text-[12px] font-medium leading-relaxed text-slate-500">{tabSubtitles[activeTab]}</p>
          </div>
          <div className="rounded-xl border border-purple-100 bg-white px-3 py-2 text-[11px] font-bold text-slate-500">
            Current Snapshot: <span className="text-emerald-600">{selectedGrowth ? showTHB(selectedGrowth.portfolio) : showTHB(portfolioSummary.portfolioValue)}</span>
          </div>
        </div>
      </div>

      <Controls
        month={selectedMonth}
        setMonth={setSelectedMonth}
        currency={currency}
        setCurrency={(c) => { setCurrency(c); showToast(`Currency: ${c}`); }}
        risk={risk}
        setRisk={(r) => { setRisk(r); showToast(`Risk profile: ${r}`); }}
        onReset={() => { setCurrency('THB'); setRisk('Moderate'); setSelectedMonth('2026-05'); showToast('Investment filters reset'); }}
        primaryLabel={
          activeTab === 'Asset Allocation' ? 'Rebalance Plan'
          : activeTab === 'DCA Planner' ? 'Add DCA Plan'
          : activeTab === 'Dividend Income' ? 'Add Dividend'
          : activeTab === 'Gold & Hedge' ? 'Add Gold Purchase'
          : activeTab === 'Portfolio Review' ? 'Add Review Note'
          : 'Add Investment'
        }
        onPrimary={() => showToast(`${activeTab} action opened`)}
      />

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        {activeTab === 'Overview' && <OverviewTab showToast={showToast} risk={risk} />}
        {activeTab === 'Asset Allocation' && <AllocationTab showToast={showToast} />}
        {activeTab === 'DCA Planner' && <DcaPlannerTab showToast={showToast} />}
        {activeTab === 'Dividend Income' && <DividendTab showToast={showToast} />}
        {activeTab === 'Gold & Hedge' && <GoldHedgeTab showToast={showToast} />}
        {activeTab === 'Portfolio Review' && <PortfolioReviewTab showToast={showToast} />}
      </motion.div>

      {toast && (
        <div className="fixed right-6 top-6 z-50 rounded-xl border border-purple-200 bg-white px-4 py-2 text-[12px] font-extrabold text-purple-700 shadow-[0_18px_44px_rgba(45,35,95,0.16)]">
          {toast}
        </div>
      )}
    </div>
  );
}
