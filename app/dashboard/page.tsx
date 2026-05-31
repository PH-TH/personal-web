'use client';
import TopBar from '@/components/TopBar';
import KpiCard from '@/components/KpiCard';
import GradientTile from '@/components/GradientTile';
import { TONES } from '@/lib/cardTones';
import {
  TrendingUp, DollarSign, Target, Shield, Award, BarChart2,
  LineChart as LineChartIcon, Wallet, Smile, Heart, BookOpen, PieChart, Briefcase,
} from 'lucide-react';
import { equityCurveData } from '@/lib/mockData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const quickTiles = [
  { label: 'Trading',     sublabel: 'เทรดและกลยุทธ์',   icon: <TrendingUp size={26} color="#fff" />,    tone: TONES.purple, href: '/dashboard/trading' },
  { label: 'Investments', sublabel: 'พอร์ตการลงทุน',    icon: <PieChart size={26} color="#fff" />,       tone: TONES.teal,   href: '/dashboard/investments' },
  { label: 'Money',       sublabel: 'การเงินส่วนตัว',    icon: <Wallet size={26} color="#fff" />,         tone: TONES.amber,  href: '/dashboard/money' },
  { label: 'Mood',        sublabel: 'อารมณ์และไดอารี่',  icon: <Smile size={26} color="#fff" />,          tone: TONES.blue,   href: '/dashboard/mood' },
  { label: 'Health',      sublabel: 'สุขภาพและนิสัย',    icon: <Heart size={26} color="#fff" />,          tone: TONES.sky,    href: '/dashboard/health' },
  { label: 'Learning',    sublabel: 'พัฒนาทักษะ',        icon: <BookOpen size={26} color="#fff" />,       tone: TONES.coral,  href: '/dashboard/learning' },
  { label: 'Work',        sublabel: 'งานและโปรเจกต์',    icon: <Briefcase size={26} color="#fff" />,      tone: TONES.violet, href: '/dashboard/work' },
  { label: 'Analytics',   sublabel: 'เจาะลึกข้อมูล',     icon: <LineChartIcon size={26} color="#fff" />,  tone: TONES.pink,   href: '/dashboard/trading?tab=analytics' },
];

const kpis = [
  { title: 'Net P&L (กำไรสุทธิ)', value: '$18,742.31', change: '+18.42%', positive: true, icon: <DollarSign size={16} color="#10b981" />, iconBg: '#d1fae5', color: '#10b981' },
  { title: 'Win Rate (อัตราชนะ)', value: '61.54%', change: '+5.21%', positive: true, icon: <Target size={16} color="#7c5cbf" />, iconBg: '#ede9ff', color: '#7c5cbf' },
  { title: 'Profit Factor', value: '1.87', change: '+0.28R', positive: true, icon: <Award size={16} color="#f59e0b" />, iconBg: '#fef3c7', color: '#f59e0b' },
  { title: 'Average R (R เฉลี่ย)', value: '1.42 R', change: '+0.22R', positive: true, icon: <BarChart2 size={16} color="#38bdf8" />, iconBg: '#e0f2fe', color: '#38bdf8' },
  { title: 'Active Challenges', value: '4', change: 'กำลังทำอยู่', positive: true, icon: <TrendingUp size={16} color="#a78bfa" />, iconBg: '#ede9ff', color: '#a78bfa' },
  { title: 'Max Drawdown (DD สูงสุด)', value: '-12.35%', change: '-2.11%', positive: false, icon: <Shield size={16} color="#f43f5e" />, iconBg: '#fff1f2', color: '#f43f5e' },
];

export default function DashboardPage() {
  return (
    <div>
      <TopBar title="Dashboard" subtitle="ติดตามผลงานและสุขภาพการเทรดของคุณแบบ real-time" />

      {/* Quick Access — colorful gradient tiles */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">Quick Access</h3>
          <span className="text-[11px] text-slate-400">เข้าถึงทุกโมดูลได้ในคลิกเดียว</span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {quickTiles.map(t => (
            <GradientTile key={t.label} {...t} />
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {kpis.map(k => (
          <KpiCard key={k.title} {...k} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Equity Curve */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-semibold text-gray-800 text-sm">เส้นทุนรวม (Equity Curve)</div>
              <div className="text-xs text-gray-400">Purple = Equity · Dashed = Buy & Hold</div>
            </div>
            <select className="text-xs border border-purple-100 rounded-lg px-2 py-1 text-gray-600 focus:outline-none">
              <option>5M</option><option>3M</option><option>1M</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={equityCurveData}>
              <defs>
                <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cbf" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#7c5cbf" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `${(v / 1000).toFixed(0)}K`} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={40} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, '']} />
              <Area type="monotone" dataKey="equity" stroke="#7c5cbf" strokeWidth={2} fill="url(#eq)" dot={false} />
              <Area type="monotone" dataKey="buyhold" stroke="#c4b5fd" strokeWidth={1.5} strokeDasharray="5 5" fill="none" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Stats */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm flex-1">
            <div className="font-semibold text-gray-800 text-sm mb-4">สถิติด่วน</div>
            <div className="space-y-3">
              {[
                { label: 'Trading Readiness', value: '82/100', bar: 82, color: '#10b981' },
                { label: 'Psychology Score', value: '78/100', bar: 78, color: '#7c5cbf' },
                { label: 'Discipline Score', value: '86/100', bar: 86, color: '#38bdf8' },
                { label: 'Rule Compliance', value: '91%', bar: 91, color: '#f59e0b' },
              ].map(s => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{s.label}</span><span className="font-semibold text-gray-700">{s.value}</span>
                  </div>
                  <div className="bg-gray-100 rounded-full h-1.5">
                    <div className="rounded-full h-1.5 transition-all" style={{ width: `${s.bar}%`, background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
            <div className="text-xs font-semibold text-purple-700 mb-2">Next Action</div>
            <div className="text-xs text-gray-600">พัฒนา Win Rate ช่วง London Session ให้สูงขึ้น +5%</div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'XAUUSD', sub: 'London', val: '$4,562.31', pct: '+8.27%', pos: true },
          { label: 'NAS100', sub: 'New York', val: '$3,202.12', pct: '+6.32%', pos: true },
          { label: 'BTCUSD', sub: 'Asia', val: '-$1,842.22', pct: '-6.21%', pos: false },
          { label: 'Trend Breakout', sub: 'Best Setup', val: '$5,102.19', pct: '+7.11%', pos: true },
        ].map(a => (
          <div key={a.label} className="bg-white rounded-2xl p-4 border border-purple-50 shadow-sm">
            <div className="text-xs font-bold text-gray-700">{a.label}</div>
            <div className="text-[10px] text-gray-400 mb-2">{a.sub}</div>
            <div className={`text-base font-bold ${a.pos ? 'text-gray-900' : 'text-red-400'}`}>{a.val}</div>
            <div className={`text-xs font-medium ${a.pos ? 'text-emerald-500' : 'text-red-400'}`}>{a.pct}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
