'use client';

import { useState } from 'react';
import TopBar from '@/components/TopBar';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, CheckCircle2, Clock, Users, Package, MapPin,
  Smartphone, Wrench, FileText, TrendingUp, AlertTriangle,
  Search, Plus, Filter, Star, ChevronRight,
  Tag, Award, Activity, Eye, Edit3, Download,
  ArrowUp, ArrowDown, Circle, BarChart3, Zap, Layers,
} from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadialBarChart, RadialBar,
} from 'recharts';

// ── Tabs ──────────────────────────────────────────────────────────────
const TABS = [
  'Overall', 'Tasks', 'Estimator', 'Part Price DOT',
  'Product', 'Manpower', 'Samsung Members',
  'PLM Status', 'Projects & Timeline',
] as const;
type WorkTab = (typeof TABS)[number];

// ── Animation helpers ──────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

// ── Mock data ─────────────────────────────────────────────────────────
const OVERALL_KPI = [
  { label: 'Daily Progress',   value: '76%', sub: 'Today', tone: 'from-violet-400 to-purple-500', ring: '#a78bfa' },
  { label: 'Weekly Progress',  value: '68%', sub: 'This week', tone: 'from-sky-400 to-blue-500', ring: '#38bdf8' },
  { label: 'Monthly Progress', value: '72%', sub: 'May 2025', tone: 'from-emerald-400 to-teal-500', ring: '#10b981' },
];

const CALENDAR_EVENTS = [
  { day: 5, title: 'New Repair', tone: 'from-violet-400 to-purple-500' },
  { day: 8, title: 'Stock Check', tone: 'from-sky-400 to-blue-500' },
  { day: 12, title: 'Team Sync', tone: 'from-emerald-400 to-teal-500' },
  { day: 15, title: 'Service Day', tone: 'from-orange-400 to-pink-500' },
  { day: 18, title: 'Inspection', tone: 'from-rose-400 to-fuchsia-500' },
  { day: 22, title: 'Training', tone: 'from-amber-400 to-orange-500' },
  { day: 25, title: 'Audit', tone: 'from-purple-400 to-indigo-500' },
];

const TASK_TREND = [
  { d: '1', v: 22 }, { d: '5', v: 35 }, { d: '10', v: 48 },
  { d: '15', v: 56 }, { d: '20', v: 64 }, { d: '25', v: 75 }, { d: '30', v: 88 },
];

const COMPLETION_BY_CAT = [
  { name: 'Repair',   value: 35, color: '#a78bfa' },
  { name: 'Stock',    value: 25, color: '#10b981' },
  { name: 'Service',  value: 22, color: '#38bdf8' },
  { name: 'Reports',  value: 18, color: '#f59e0b' },
];

const UPCOMING_DEADLINES = [
  { name: 'PLM Quarterly Plan', date: 'May 28', urgent: true,  tag: 'PLM' },
  { name: 'Part Price Refresh',  date: 'May 30', urgent: false, tag: 'Stock' },
  { name: 'Samsung Report',      date: 'Jun 02', urgent: false, tag: 'Report' },
  { name: 'Team Performance',    date: 'Jun 05', urgent: false, tag: 'HR' },
];

const TASKS_LIST = [
  { name: 'Practice SO Product Roadmap', status: 'In Progress', priority: 'High', deadline: 'May 28, 2025', people: 3, role: 'PM' },
  { name: 'Review SOP New Update',       status: 'On Track',    priority: 'High', deadline: 'May 30, 2025', people: 2, role: 'Lead' },
  { name: 'Manpower Plan',               status: 'In Progress', priority: 'Med',  deadline: 'Jun 2, 2025',  people: 4, role: 'HR' },
  { name: 'Samsung Members Cluster',     status: 'Planned',     priority: 'Med',  deadline: 'Jun 5, 2025',  people: 3, role: 'Ops' },
  { name: 'Projects & Timeline',         status: 'On Track',    priority: 'High', deadline: 'Jun 8, 2025',  people: 5, role: 'PM' },
];

const KANBAN = {
  'In Progress': ['Practice SO Product', 'Review SOP Update', 'Manpower Plan'],
  'Planned':      ['Samsung Members', 'Audit Cycle'],
  'On Track':     ['Quarterly Review', 'Stock Refresh'],
  'Done':         ['Daily Report'],
};

const REPAIR_PARTS = [
  { name: 'Display Assembly',        price: 8500,  qty: 1, total: 8500 },
  { name: 'Front Camera Adhesive',   price: 250,   qty: 1, total: 250 },
  { name: 'Heat Dissipation Sheet',  price: 380,   qty: 1, total: 380 },
  { name: 'Service Pack',            price: 1200,  qty: 1, total: 1200 },
];

const SYMPTOMS = [
  { name: 'Screen Crack',       count: 47864, pct: 38 },
  { name: 'Battery Issue',      count: 28430, pct: 22 },
  { name: 'Charging Port',      count: 18250, pct: 14 },
  { name: 'Speaker Failure',    count: 12180, pct: 10 },
  { name: 'Software Crash',     count: 9870,  pct: 8  },
  { name: 'Camera Module',      count: 7100,  pct: 8  },
];

const COMMON_MODELS = [
  { name: 'A35',         value: 33.6 },
  { name: 'A25',         value: 26.5 },
  { name: 'S24 Ultra',   value: 18.6 },
  { name: 'S24+',        value: 12.5 },
  { name: 'Tab S9',      value: 8.8 },
];

const PARTS_TABLE = [
  { model: 'A25', cat: 'Display', name: 'Display Assembly',     code: 'GH82-31234A', price: '฿8,500.00', updated: 'May 18, 2025' },
  { model: 'A25', cat: 'Battery', name: 'Battery Pack',          code: 'GH82-31235B', price: '฿1,250.00', updated: 'May 18, 2025' },
  { model: 'A25', cat: 'Back',    name: 'Back Cover',            code: 'GH82-31236C', price: '฿650.00',   updated: 'May 18, 2025' },
  { model: 'A25', cat: 'Frame',   name: 'Main Frame',            code: 'GH82-31237D', price: '฿1,800.00', updated: 'May 18, 2025' },
  { model: 'A25', cat: 'Cam',     name: 'Front Camera',          code: 'GH82-31238E', price: '฿920.00',   updated: 'May 18, 2025' },
  { model: 'A25', cat: 'Port',    name: 'Charging Port',         code: 'GH82-31239F', price: '฿420.00',   updated: 'May 18, 2025' },
  { model: 'A25', cat: 'Speaker', name: 'Speaker Module',        code: 'GH82-31240G', price: '฿350.00',   updated: 'May 18, 2025' },
];

const PARTS_DOT_KPI = [
  { label: 'Total Models',   value: '128',   sub: '+4 this week',   tone: 'from-violet-400 to-purple-500', icon: Smartphone },
  { label: 'Total Parts',    value: '5,842', sub: '+12% MoM',       tone: 'from-emerald-400 to-teal-500',  icon: Layers },
  { label: 'Recently Updated', value: '139', sub: 'Last 7 days',    tone: 'from-orange-400 to-pink-500',   icon: Activity },
  { label: 'Exports Ready',  value: '5,842', sub: 'CSV/Excel',      tone: 'from-sky-400 to-blue-500',      icon: Download },
];

const PRODUCTS_TOP = [
  { name: 'Galaxy S24 Ultra',  rating: 4.9, reviews: 2340, icon: '📱', tone: 'from-violet-400 to-purple-500' },
  { name: 'Galaxy Tab S9',     rating: 4.8, reviews: 1820, icon: '📱', tone: 'from-emerald-400 to-teal-500' },
  { name: 'Galaxy Z Fold 6',   rating: 4.7, reviews: 1450, icon: '📱', tone: 'from-rose-400 to-pink-500' },
  { name: 'Galaxy Watch 6',    rating: 4.6, reviews: 980,  icon: '⌚', tone: 'from-sky-400 to-blue-500' },
];

const PRODUCT_GRID = [
  { name: 'Galaxy S24',      cat: 'Smartphone', tone: 'from-violet-400 to-purple-500', icon: '📱' },
  { name: 'Galaxy S24+',     cat: 'Smartphone', tone: 'from-rose-400 to-pink-500',     icon: '📱' },
  { name: 'Galaxy S24 Ultra',cat: 'Smartphone', tone: 'from-emerald-400 to-teal-500',  icon: '📱' },
  { name: 'Galaxy Tab S9',   cat: 'Tablet',     tone: 'from-amber-400 to-orange-500',  icon: '📱' },
  { name: 'Watch 6 Classic', cat: 'Wearable',   tone: 'from-sky-400 to-blue-500',      icon: '⌚' },
  { name: 'Watch 6',         cat: 'Wearable',   tone: 'from-purple-400 to-violet-500', icon: '⌚' },
  { name: 'Buds Pro',        cat: 'Audio',      tone: 'from-orange-400 to-rose-500',   icon: '🎧' },
  { name: 'Buds FE',         cat: 'Audio',      tone: 'from-rose-400 to-fuchsia-500',  icon: '🎧' },
];

const MANPOWER_KPI = [
  { label: 'Total Service Centers', value: '142',   sub: 'Nationwide',       tone: 'from-violet-400 to-purple-500' },
  { label: 'Total Technicians',     value: '1,256', sub: 'Active',           tone: 'from-emerald-400 to-teal-500' },
  { label: 'Highest Workload',      value: 'Central', sub: 'Region',         tone: 'from-orange-400 to-pink-500' },
  { label: 'Understaffed Centers',  value: '18',    sub: 'Need attention',   tone: 'from-rose-400 to-fuchsia-500' },
];

const REGIONS_WORKLOAD = [
  { region: 'North',     load: 'Medium',     pct: 62, color: 'emerald' },
  { region: 'Northeast', load: 'High',       pct: 88, color: 'orange'  },
  { region: 'Central',   load: 'Very High',  pct: 95, color: 'rose'    },
  { region: 'South',     load: 'Low',        pct: 35, color: 'sky'     },
  { region: 'West',      load: 'Medium',     pct: 55, color: 'violet'  },
];

const SAMSUNG_MEMBERS_KPI = [
  { label: 'Total Members',    value: '128,420', sub: '+8.4% MoM',  tone: 'from-violet-400 to-purple-500' },
  { label: 'New This Week',    value: '4,250',   sub: '+12%',       tone: 'from-emerald-400 to-teal-500' },
  { label: 'Premium Members',  value: '32,180',  sub: '25% share',  tone: 'from-orange-400 to-pink-500' },
  { label: 'Avg Engagement',   value: '78%',     sub: 'Healthy',    tone: 'from-sky-400 to-blue-500' },
];

const PLM_KPI = [
  { label: 'Active Products',  value: '24',  sub: 'In Lifecycle', tone: 'from-violet-400 to-purple-500' },
  { label: 'Phase: Launch',    value: '6',   sub: 'New',          tone: 'from-emerald-400 to-teal-500' },
  { label: 'Phase: Growth',    value: '12',  sub: 'Scaling',      tone: 'from-sky-400 to-blue-500' },
  { label: 'Phase: Decline',   value: '4',   sub: 'End of life',  tone: 'from-rose-400 to-fuchsia-500' },
];

const PROJECTS_TIMELINE = [
  { name: 'SOP Refresh Q2',     start: 'May 1',  end: 'Jun 30',  status: 'In Progress', progress: 65, color: 'violet'  },
  { name: 'Part Price DOT Sync', start: 'May 10', end: 'Jun 15', status: 'On Track',    progress: 80, color: 'emerald' },
  { name: 'Manpower Reorg',     start: 'May 15', end: 'Jul 20',  status: 'In Progress', progress: 42, color: 'sky'     },
  { name: 'Samsung Members 2.0', start: 'May 20', end: 'Aug 30', status: 'Planned',     progress: 18, color: 'orange'  },
  { name: 'PLM Phase Review',   start: 'May 25', end: 'Jun 25',  status: 'On Track',    progress: 55, color: 'rose'    },
];

const TONE_BG = {
  violet:  { bg: 'bg-violet-50',  text: 'text-violet-700',  bar: 'bg-violet-500',  border: 'border-violet-200'  },
  purple:  { bg: 'bg-purple-50',  text: 'text-purple-700',  bar: 'bg-purple-500',  border: 'border-purple-200'  },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', bar: 'bg-emerald-500', border: 'border-emerald-200' },
  sky:     { bg: 'bg-sky-50',     text: 'text-sky-700',     bar: 'bg-sky-500',     border: 'border-sky-200'     },
  orange:  { bg: 'bg-orange-50',  text: 'text-orange-700',  bar: 'bg-orange-500',  border: 'border-orange-200'  },
  rose:    { bg: 'bg-rose-50',    text: 'text-rose-700',    bar: 'bg-rose-500',    border: 'border-rose-200'    },
} as const;
type ToneKey = keyof typeof TONE_BG;

// ── Reusable components ───────────────────────────────────────────────
function KpiCard({ label, value, sub, tone, icon: Icon }: {
  label: string; value: string; sub: string; tone: string; icon?: React.ElementType;
}) {
  return (
    <motion.div variants={fadeUp}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-4 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone}`} />
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">{label}</div>
          <div className="mt-2 stat-num text-3xl font-bold text-gray-900">{value}</div>
          <div className="text-[11px] text-gray-500 mt-1">{sub}</div>
        </div>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tone} flex items-center justify-center`}>
            <Icon size={18} className="text-white" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SectionCard({ title, subtitle, action, children, className = '' }: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeUp}
      className={`bg-white rounded-2xl border border-purple-100 p-5 shadow-sm ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  );
}

function RingProgress({ value, color, label }: { value: number; color: string; label: string }) {
  const r = 36, c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex">
      <svg width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r={r} stroke="#ede9ff" strokeWidth="8" fill="none" />
        <motion.circle cx="45" cy="45" r={r} stroke={color} strokeWidth="8" fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - value / 100) }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          strokeLinecap="round" transform="rotate(-90 45 45)" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-xl font-bold stat-num text-gray-900">{value}%</div>
        <div className="text-[9px] text-gray-500">{label}</div>
      </div>
    </div>
  );
}

// ─── Tab: Overall ─────────────────────────────────────────────────────
function OverallTab({ showToast }: { showToast: (msg: string) => void }) {
  const days = Array.from({ length: 35 }, (_, i) => i - 3);
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      {/* Calendar + 3 progress rings */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="May 2025" subtitle="Production calendar" className="xl:col-span-2"
          action={
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-lg bg-purple-100 text-purple-700 text-xs font-medium">Today</button>
              <button className="px-3 py-1.5 rounded-lg bg-white border border-purple-100 text-xs">‹</button>
              <button className="px-3 py-1.5 rounded-lg bg-white border border-purple-100 text-xs">›</button>
            </div>
          }
        >
          <div className="grid grid-cols-7 gap-1.5">
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-500 uppercase pb-1">{d}</div>
            ))}
            {days.map((d, i) => {
              const ev = CALENDAR_EVENTS.find(e => e.day === d);
              const isValid = d > 0 && d <= 31;
              return (
                <motion.div key={i}
                  whileHover={isValid ? { scale: 1.05 } : {}}
                  className={`aspect-square rounded-lg p-1.5 border ${
                    isValid
                      ? ev
                        ? `bg-gradient-to-br ${ev.tone} text-white border-transparent cursor-pointer shadow-sm hover:shadow-md`
                        : 'bg-white border-gray-100 hover:border-purple-200'
                      : 'bg-gray-50/50 border-gray-50'
                  } transition-all`}
                  onClick={() => isValid && ev && showToast(`View ${ev.title}`)}
                >
                  {isValid && (
                    <>
                      <div className={`text-[10px] font-semibold ${ev ? 'text-white/90' : 'text-gray-600'}`}>{d}</div>
                      {ev && <div className="text-[9px] mt-0.5 truncate">{ev.title}</div>}
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </SectionCard>

        <div className="grid grid-cols-3 xl:grid-cols-1 gap-3">
          {OVERALL_KPI.map((k, i) => (
            <motion.div key={k.label} variants={fadeUp}
              className="bg-white rounded-2xl border border-purple-100 p-4 shadow-sm flex flex-col items-center justify-center">
              <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-2">{k.label}</div>
              <RingProgress value={parseInt(k.value)} color={k.ring} label={k.sub} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Crucial Tasks + Reminder */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SectionCard title="Crucial Tasks" subtitle="Top 50"
          action={<button onClick={() => showToast('View all crucial')} className="text-xs text-purple-600 font-medium hover:underline">View All</button>}>
          <div className="space-y-2">
            {['Practice SO Product Roadmap','Review SOP New Update','Samsung Members Cluster Plan','Q2 KPI Final Report'].map((t, i) => (
              <motion.div key={i} variants={fadeUp}
                className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-purple-50 transition cursor-pointer">
                <div className={`w-2 h-2 rounded-full ${['bg-rose-500','bg-orange-500','bg-emerald-500','bg-sky-500'][i]}`} />
                <div className="text-xs text-gray-700 flex-1">{t}</div>
                <ChevronRight size={12} className="text-gray-400" />
              </motion.div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Reminders" subtitle="What's coming up"
          action={<button onClick={() => showToast('Add reminder')} className="text-xs px-2 py-1 rounded-md bg-purple-100 text-purple-700">+ Add</button>}>
          <div className="space-y-2">
            {[
              { name: 'Team Sync at 14:00',     tag: 'Daily',    color: 'sky'     },
              { name: 'Stock Audit prep',       tag: 'Weekly',   color: 'emerald' },
              { name: 'Samsung Report due',     tag: 'May 30',   color: 'rose'    },
              { name: 'Service Day - Central',  tag: 'May 15',   color: 'orange'  },
            ].map((r, i) => {
              const tone = TONE_BG[r.color as ToneKey];
              return (
                <motion.div key={i} variants={fadeUp}
                  className={`flex items-center gap-2 p-2.5 rounded-lg ${tone.bg}`}>
                  <Clock size={14} className={tone.text} />
                  <div className="text-xs font-medium text-gray-800 flex-1">{r.name}</div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full bg-white ${tone.text}`}>{r.tag}</span>
                </motion.div>
              );
            })}
          </div>
        </SectionCard>
      </div>

      {/* Deadlines + Completion + Trend */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Upcoming Deadlines"
          action={<button className="text-xs text-purple-600 font-medium hover:underline">View All</button>}>
          <div className="space-y-3">
            {UPCOMING_DEADLINES.map((d, i) => (
              <motion.div key={i} variants={fadeUp}
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-purple-50 transition cursor-pointer">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${d.urgent ? 'bg-rose-100' : 'bg-purple-100'}`}>
                  {d.urgent
                    ? <AlertTriangle size={14} className="text-rose-600" />
                    : <FileText size={14} className="text-purple-700" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-800 truncate">{d.name}</div>
                  <div className="text-[10px] text-gray-500">{d.tag} · {d.date}</div>
                </div>
                {d.urgent && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700">Urgent</span>}
              </motion.div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Completion Overview" subtitle="By Category">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={COMPLETION_BY_CAT} cx="50%" cy="50%" innerRadius={50} outerRadius={75}
                paddingAngle={2} dataKey="value">
                {COMPLETION_BY_CAT.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {COMPLETION_BY_CAT.map(c => (
              <div key={c.name} className="flex items-center gap-1.5 text-[10px]">
                <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                <span className="text-gray-700">{c.name} {c.value}%</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Task Completion Trend" subtitle="Last 30 days">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={TASK_TREND}>
              <defs>
                <linearGradient id="trendG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis dataKey="d" stroke="#94a3b8" fontSize={10} />
              <YAxis stroke="#94a3b8" fontSize={10} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Area type="monotone" dataKey="v" stroke="#7c5cbf" strokeWidth={2.5} fill="url(#trendG)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </motion.div>
  );
}

// ─── Tab: Tasks ───────────────────────────────────────────────────────
function TasksTab({ showToast }: { showToast: (msg: string) => void }) {
  const [search, setSearch] = useState('');
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Total',       value: '68',  tone: 'from-violet-400 to-purple-500' },
          { label: 'In Progress', value: '18',  tone: 'from-sky-400 to-blue-500' },
          { label: 'In Planning', value: '8',   tone: 'from-orange-400 to-pink-500' },
          { label: 'Completed',   value: '32',  tone: 'from-emerald-400 to-teal-500' },
          { label: 'Waiting',     value: '3',   tone: 'from-amber-400 to-orange-500' },
          { label: 'Rejected',    value: '7',   tone: 'from-rose-400 to-fuchsia-500' },
          { label: 'On Hold',     value: '7',   tone: 'from-purple-400 to-indigo-500' },
        ].map((k) => <KpiCard key={k.label} {...k} />)}
      </div>

      <SectionCard title="Task List" subtitle={`Showing 5 of ${TASKS_LIST.length} tasks`}
        action={
          <div className="flex gap-2 items-center">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search…"
                className="pl-7 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs w-40" />
            </div>
            <button className="px-2.5 py-1.5 rounded-lg bg-white border border-purple-100 text-xs flex items-center gap-1">
              <Filter size={11} /> Filter
            </button>
            <button onClick={() => showToast('New task added')}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold flex items-center gap-1">
              <Plus size={11} /> Add Task
            </button>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-gray-100">
              <tr>
                <th className="text-left py-2">Task Name</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Priority</th>
                <th className="text-left py-2">Deadline</th>
                <th className="text-left py-2">People</th>
                <th className="text-left py-2">Role</th>
                <th className="text-right py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {TASKS_LIST.filter(t => t.name.toLowerCase().includes(search.toLowerCase())).map((t, i) => (
                <motion.tr key={i} variants={fadeUp}
                  className="border-b border-gray-50 hover:bg-purple-50/30 transition">
                  <td className="py-3 font-semibold text-gray-800">{t.name}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                      t.status === 'In Progress' ? 'bg-sky-100 text-sky-700' :
                      t.status === 'On Track' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>{t.status}</span>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                      t.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-purple-100 text-purple-700'
                    }`}>{t.priority}</span>
                  </td>
                  <td className="py-3 text-gray-600">{t.deadline}</td>
                  <td className="py-3">
                    <div className="flex -space-x-2">
                      {Array(Math.min(t.people, 3)).fill(null).map((_, j) => (
                        <div key={j} className={`w-6 h-6 rounded-full ring-2 ring-white text-[10px] text-white flex items-center justify-center font-bold ${
                          ['bg-violet-400', 'bg-emerald-400', 'bg-sky-400'][j]
                        }`}>
                          {String.fromCharCode(65 + j)}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 text-gray-600">{t.role}</td>
                  <td className="py-3 text-right">
                    <button onClick={() => showToast(`Open ${t.name}`)}
                      className="text-purple-600 hover:underline">Open</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <SectionCard title="Kanban Preview" subtitle="Drag-and-drop task board">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(Object.entries(KANBAN) as [string, string[]][]).map(([status, items], i) => {
              const tones = ['from-violet-400 to-purple-500','from-orange-400 to-pink-500','from-emerald-400 to-teal-500','from-sky-400 to-blue-500'];
              return (
                <motion.div key={status} variants={fadeUp}
                  className="rounded-xl bg-purple-50/40 p-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${tones[i]} text-white text-[10px] font-bold uppercase tracking-wider mb-2 text-center`}>
                    {status}
                  </div>
                  <div className="space-y-1.5">
                    {items.map((item, j) => (
                      <div key={j} className="p-2 rounded-lg bg-white shadow-sm text-[11px] text-gray-700 cursor-pointer hover:shadow-md transition">
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Calendar View" subtitle="May 2025">
          <div className="grid grid-cols-7 gap-1">
            {['M','T','W','T','F','S','S'].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-semibold text-gray-500 pb-1">{d}</div>
            ))}
            {Array(31).fill(null).map((_, i) => {
              const has = [5, 8, 12, 15, 18, 22, 25].includes(i + 1);
              return (
                <div key={i} className={`aspect-square rounded-md flex items-center justify-center text-[10px] ${
                  has ? 'bg-purple-200 text-purple-800 font-bold' : 'text-gray-500 hover:bg-purple-50'
                }`}>
                  {i + 1}
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </motion.div>
  );
}

// ─── Tab: Estimator ───────────────────────────────────────────────────
function EstimatorTab({ showToast }: { showToast: (msg: string) => void }) {
  const [device, setDevice] = useState('Galaxy Z Fold 6');
  const partsTotal = REPAIR_PARTS.reduce((s, p) => s + p.total, 0);
  const labor = 1500;
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Select Repair Details" subtitle="Device & Service" className="xl:col-span-1">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-700">Device Category</label>
              <select className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white">
                <option>Smartphone</option><option>Tablet</option><option>Watch</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700">Model</label>
              <select value={device} onChange={e => setDevice(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white">
                <option>Galaxy Z Fold 6</option><option>Galaxy S24 Ultra</option><option>Galaxy A25</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700">Service Type</label>
              <select className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white">
                <option>Display Replacement</option><option>Battery Replacement</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-2 bg-purple-50 rounded-lg">
              <span className="text-xs text-gray-700">Out of Warranty</span>
              <button className="w-9 h-5 rounded-full bg-purple-500 relative">
                <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-white rounded-full" />
              </button>
            </div>
            <button onClick={() => showToast('Estimate calculated')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90">
              <Zap size={13} /> Generate Estimate
            </button>
          </div>
        </SectionCard>

        <SectionCard title="Estimator Result" subtitle={`Galaxy Z Fold 6`} className="xl:col-span-2"
          action={
            <button onClick={() => showToast('Quote exported')}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1">
              <Download size={11} /> Export
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="text-left py-2">Part Name</th>
                  <th className="text-right py-2">Part Price</th>
                  <th className="text-center py-2">Qty</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {REPAIR_PARTS.map((p, i) => (
                  <motion.tr key={i} variants={fadeUp}
                    className="border-b border-gray-50 hover:bg-purple-50/30">
                    <td className="py-3 font-medium text-gray-800">{p.name}</td>
                    <td className="py-3 text-right text-gray-600 stat-num">฿{p.price.toLocaleString()}</td>
                    <td className="py-3 text-center text-gray-600">{p.qty}</td>
                    <td className="py-3 text-right font-bold text-purple-700 stat-num">฿{p.total.toLocaleString()}</td>
                  </motion.tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-purple-50">
                  <td className="py-3 font-semibold text-gray-700">Labor Cost</td>
                  <td colSpan={2} />
                  <td className="py-3 text-right font-bold text-purple-700 stat-num">฿{labor.toLocaleString()}</td>
                </tr>
                <tr className="bg-gradient-to-r from-purple-500 to-violet-500 text-white">
                  <td className="py-3 px-2 font-bold">Estimated Total (Incl. Labor)</td>
                  <td colSpan={2} />
                  <td className="py-3 px-2 text-right text-lg font-bold stat-num">฿{(partsTotal + labor).toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-4 p-3 rounded-xl bg-orange-50 border border-orange-100">
            <div className="text-[11px] uppercase tracking-wider text-orange-700 font-bold mb-1">Repair Remarks</div>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>· Genuine parts only, OEM certified</li>
              <li>· 6-month warranty on replaced parts</li>
              <li>· Estimated turnaround: 3-5 business days</li>
            </ul>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SectionCard title="Most Reported Symptoms" subtitle="Common issues this month">
          <div className="space-y-2.5">
            {SYMPTOMS.slice(0, 4).map((s, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-700">{s.name}</span>
                  <span className="text-gray-500 stat-num">{s.count.toLocaleString()}</span>
                </div>
                <div className="w-full bg-purple-50 rounded-full h-1.5">
                  <motion.div className="bg-purple-500 h-1.5 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct * 2.5}%` }}
                    transition={{ duration: 1, ease: 'easeOut', delay: i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Highest Cost Repairs" subtitle="Top-tier repairs">
          <div className="text-center py-3">
            <div className="text-3xl font-bold text-purple-700 stat-num">฿46,850</div>
            <div className="text-xs text-gray-500 mt-1">Galaxy Z Fold 6</div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 bg-purple-50 rounded-lg">
                <div className="text-gray-500">Avg</div>
                <div className="font-bold text-purple-700 stat-num">฿18,420</div>
              </div>
              <div className="p-2 bg-emerald-50 rounded-lg">
                <div className="text-gray-500">Min</div>
                <div className="font-bold text-emerald-700 stat-num">฿3,200</div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Common Models" subtitle="Highest repair count">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={COMMON_MODELS} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis type="number" stroke="#94a3b8" fontSize={10} />
              <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={10} width={60} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Bar dataKey="value" fill="#a78bfa" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <SectionCard title="Repair Workflow" subtitle="Step-by-step service process">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { step: 'Check-in',          icon: '📥', tone: 'from-violet-400 to-purple-500' },
            { step: 'Symptom Detection', icon: '🔍', tone: 'from-sky-400 to-blue-500' },
            { step: 'Estimate Approved', icon: '✅', tone: 'from-emerald-400 to-teal-500' },
            { step: 'Repair',             icon: '🔧', tone: 'from-orange-400 to-pink-500' },
            { step: 'Quality Check',     icon: '⭐', tone: 'from-rose-400 to-fuchsia-500' },
          ].map((w, i) => (
            <motion.div key={i} variants={fadeUp}
              className={`p-4 rounded-xl bg-gradient-to-br ${w.tone} text-white text-center cursor-pointer hover:shadow-md transition`}>
              <div className="text-3xl mb-2">{w.icon}</div>
              <div className="text-[11px] uppercase tracking-wider opacity-90">Step {i + 1}</div>
              <div className="text-sm font-bold mt-1">{w.step}</div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </motion.div>
  );
}

// ─── Tab: Part Price DOT ──────────────────────────────────────────────
function PartPriceDOTTab({ showToast }: { showToast: (msg: string) => void }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('A25');
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PARTS_DOT_KPI.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Parts Catalog" subtitle="Search and explore the full inventory" className="xl:col-span-2"
          action={
            <div className="flex gap-2">
              <div className="relative">
                <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search parts…"
                  className="pl-7 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs w-40" />
              </div>
              <button onClick={() => showToast('CSV exported')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-semibold">CSV</button>
              <button onClick={() => showToast('Excel exported')}
                className="px-3 py-1.5 rounded-lg bg-violet-500 text-white text-xs font-semibold">Excel</button>
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="text-left py-2">Model</th>
                  <th className="text-left py-2">Category</th>
                  <th className="text-left py-2">Part Name</th>
                  <th className="text-left py-2">Code</th>
                  <th className="text-right py-2">Price</th>
                  <th className="text-left py-2">Updated</th>
                </tr>
              </thead>
              <tbody>
                {PARTS_TABLE.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).map((p, i) => (
                  <motion.tr key={i} variants={fadeUp}
                    onClick={() => { setSelected(p.model); showToast(`${p.model} selected`); }}
                    className={`border-b border-gray-50 hover:bg-purple-50/30 cursor-pointer ${selected === p.model && p.cat === 'Display' ? 'bg-purple-50' : ''}`}>
                    <td className="py-2.5 font-semibold text-gray-800">{p.model}</td>
                    <td className="py-2.5">
                      <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px]">{p.cat}</span>
                    </td>
                    <td className="py-2.5 text-gray-700">{p.name}</td>
                    <td className="py-2.5 text-gray-500 font-mono text-[10px]">{p.code}</td>
                    <td className="py-2.5 text-right font-bold text-purple-700 stat-num">{p.price}</td>
                    <td className="py-2.5 text-gray-500 text-[10px]">{p.updated}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span>Showing 7 of 5,842 parts</span>
            <div className="flex gap-1">
              <button className="w-6 h-6 rounded-md bg-purple-100 text-purple-700">1</button>
              <button className="w-6 h-6 rounded-md hover:bg-purple-50">2</button>
              <button className="w-6 h-6 rounded-md hover:bg-purple-50">3</button>
            </div>
          </div>
        </SectionCard>

        <SectionCard title={selected} subtitle="Model overview">
          <div className="p-4 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 text-white mb-3">
            <div className="text-3xl mb-2">📱</div>
            <div className="font-bold text-base">Galaxy {selected}</div>
            <div className="text-xs opacity-90 mt-1">Smartphone · 2024</div>
          </div>
          <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Parts Summary (5)</div>
          <div className="space-y-2">
            {PARTS_TABLE.slice(0, 5).map((p, i) => (
              <div key={i} className="flex justify-between items-center p-2 rounded-lg hover:bg-purple-50 text-xs">
                <span className="text-gray-700">{p.cat}</span>
                <span className="font-bold text-purple-700 stat-num">{p.price}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </motion.div>
  );
}

// ─── Tab: Product ─────────────────────────────────────────────────────
function ProductTab({ showToast }: { showToast: (msg: string) => void }) {
  const [selected, setSelected] = useState(PRODUCT_GRID[2]);
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <SectionCard title="Top Rated Reviews" subtitle="Best customer feedback"
        action={<button onClick={() => showToast('View all reviews')} className="text-xs text-purple-600 font-medium hover:underline">View All</button>}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {PRODUCTS_TOP.map((p, i) => (
            <motion.div key={i} variants={fadeUp}
              className={`p-4 rounded-xl bg-gradient-to-br ${p.tone} text-white shadow-sm hover:shadow-md transition cursor-pointer`}>
              <div className="text-2xl mb-2">{p.icon}</div>
              <div className="text-xs font-semibold">{p.name}</div>
              <div className="flex items-center gap-1 mt-1">
                <Star size={11} className="fill-yellow-300 text-yellow-300" />
                <span className="text-xs font-bold stat-num">{p.rating}</span>
                <span className="text-[10px] opacity-80">· {p.reviews}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Product Catalog" subtitle="Galaxy device lineup" className="xl:col-span-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {PRODUCT_GRID.map((p, i) => (
              <motion.div key={i} variants={fadeUp}
                onClick={() => { setSelected(p); showToast(`Selected ${p.name}`); }}
                whileHover={{ y: -3 }}
                className={`p-3 rounded-xl bg-white border-2 ${selected.name === p.name ? 'border-purple-400 shadow-md' : 'border-purple-100'} cursor-pointer transition-all`}>
                <div className={`h-16 rounded-lg bg-gradient-to-br ${p.tone} flex items-center justify-center text-3xl mb-2`}>
                  {p.icon}
                </div>
                <div className="text-xs font-bold text-gray-800">{p.name}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">{p.cat}</div>
              </motion.div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={selected.name} subtitle={`${selected.cat} · Detail spec`}>
          <div className={`h-32 rounded-xl bg-gradient-to-br ${selected.tone} flex items-center justify-center text-6xl mb-3`}>
            {selected.icon}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Launch Year', value: '2024' },
              { label: 'CPU',         value: 'Exynos 2400' },
              { label: 'RAM',         value: '12 GB' },
              { label: 'Display',     value: '6.8" AMOLED' },
              { label: 'Battery',     value: '5000 mAh' },
              { label: 'OS',          value: 'Android 14' },
            ].map((s, i) => (
              <div key={i} className="p-2 rounded-lg bg-purple-50">
                <div className="text-[10px] text-gray-500 uppercase">{s.label}</div>
                <div className="text-xs font-bold text-gray-800">{s.value}</div>
              </div>
            ))}
          </div>
          <button onClick={() => showToast(`Full specs for ${selected.name}`)}
            className="mt-3 w-full py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold hover:opacity-90">
            View Full Spec
          </button>
        </SectionCard>
      </div>
    </motion.div>
  );
}

// ─── Tab: Manpower ────────────────────────────────────────────────────
function ManpowerTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {MANPOWER_KPI.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Regional Workload Map" subtitle="Thailand Service Centers" className="xl:col-span-2">
          <div className="space-y-3">
            {REGIONS_WORKLOAD.map((r, i) => {
              const tone = TONE_BG[r.color as ToneKey];
              return (
                <motion.div key={i} variants={fadeUp}
                  className={`p-3 rounded-xl ${tone.bg}`}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className={tone.text} />
                      <span className="text-sm font-semibold text-gray-800">{r.region}</span>
                    </div>
                    <span className={`text-xs font-bold ${tone.text}`}>{r.load} · {r.pct}%</span>
                  </div>
                  <div className="w-full bg-white/60 rounded-full h-1.5">
                    <motion.div className={`${tone.bar} h-1.5 rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${r.pct}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: i * 0.1 }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Central Service Center" subtitle="Chiang Mai">
          <div className="p-3 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 text-white mb-3">
            <div className="text-[11px] opacity-90">Branch</div>
            <div className="font-bold text-base">Plaza Northern Region</div>
            <div className="text-xs opacity-80 mt-1">📞 02-XXXX-XXXX</div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-purple-50 text-center">
              <div className="text-[10px] text-gray-500">Technicians</div>
              <div className="font-bold text-purple-700 stat-num">18</div>
            </div>
            <div className="p-2 rounded-lg bg-emerald-50 text-center">
              <div className="text-[10px] text-gray-500">Workload</div>
              <div className="font-bold text-emerald-700">Medium</div>
            </div>
          </div>
          <div className="mt-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">Technician List</div>
          <div className="space-y-1.5">
            {['Pong N.','Nina A.','Mark K.','Tan L.','Ploy M.'].map((n, i) => (
              <div key={i} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-purple-50">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-300 to-purple-400 text-white text-[10px] font-bold flex items-center justify-center">
                  {n.charAt(0)}
                </div>
                <span className="text-xs text-gray-700">{n}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </motion.div>
  );
}

// ─── Tab: Samsung Members ─────────────────────────────────────────────
function SamsungMembersTab({ showToast }: { showToast: (msg: string) => void }) {
  const memberGrowth = [
    { m: 'Jan', v: 102000 }, { m: 'Feb', v: 108000 }, { m: 'Mar', v: 114000 },
    { m: 'Apr', v: 120000 }, { m: 'May', v: 128420 },
  ];
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SAMSUNG_MEMBERS_KPI.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Member Growth" subtitle="Last 5 months" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={memberGrowth}>
              <defs>
                <linearGradient id="grG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis dataKey="m" stroke="#94a3b8" fontSize={10} />
              <YAxis stroke="#94a3b8" fontSize={10} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Area type="monotone" dataKey="v" stroke="#7c5cbf" strokeWidth={2.5} fill="url(#grG)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Member Tiers" subtitle="Distribution by tier">
          <div className="space-y-3">
            {[
              { tier: 'Bronze',   pct: 45, color: 'orange'  },
              { tier: 'Silver',   pct: 30, color: 'sky'     },
              { tier: 'Gold',     pct: 20, color: 'violet'  },
              { tier: 'Platinum', pct: 5,  color: 'emerald' },
            ].map((t, i) => {
              const tone = TONE_BG[t.color as ToneKey];
              return (
                <motion.div key={i} variants={fadeUp}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-700 font-medium">{t.tier}</span>
                    <span className={`font-bold stat-num ${tone.text}`}>{t.pct}%</span>
                  </div>
                  <div className={`w-full ${tone.bg} rounded-full h-2`}>
                    <motion.div className={`${tone.bar} h-2 rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${t.pct}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </motion.div>
  );
}

// ─── Tab: PLM Status ──────────────────────────────────────────────────
function PLMStatusTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PLM_KPI.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <SectionCard title="Product Lifecycle Phases" subtitle="From launch to end-of-life">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { phase: 'Launch',     count: 6,  desc: 'Just released',  tone: 'from-emerald-400 to-teal-500',   icon: '🚀' },
            { phase: 'Growth',     count: 12, desc: 'Scaling fast',   tone: 'from-sky-400 to-blue-500',       icon: '📈' },
            { phase: 'Maturity',   count: 8,  desc: 'Stable',         tone: 'from-violet-400 to-purple-500',  icon: '🏆' },
            { phase: 'Decline',    count: 4,  desc: 'End of life',    tone: 'from-rose-400 to-fuchsia-500',   icon: '📉' },
          ].map((p, i) => (
            <motion.div key={i} variants={fadeUp}
              whileHover={{ y: -3 }}
              className={`p-4 rounded-xl bg-gradient-to-br ${p.tone} text-white cursor-pointer hover:shadow-md transition`}>
              <div className="text-3xl mb-2">{p.icon}</div>
              <div className="text-[11px] uppercase tracking-wider opacity-90">Phase</div>
              <div className="text-base font-bold">{p.phase}</div>
              <div className="text-3xl font-bold stat-num mt-2">{p.count}</div>
              <div className="text-[10px] opacity-80 mt-1">{p.desc}</div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </motion.div>
  );
}

// ─── Tab: Projects & Timeline ─────────────────────────────────────────
function ProjectsTimelineTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
      <SectionCard title="Active Projects" subtitle="Gantt-style timeline overview"
        action={
          <button onClick={() => showToast('New project created')}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold flex items-center gap-1">
            <Plus size={11} /> Add Project
          </button>
        }
      >
        <div className="space-y-3">
          {PROJECTS_TIMELINE.map((p, i) => {
            const tone = TONE_BG[p.color as ToneKey];
            return (
              <motion.div key={i} variants={fadeUp}
                className={`p-3 rounded-xl ${tone.bg}`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-sm font-bold text-gray-800">{p.name}</div>
                    <div className="text-[10px] text-gray-500">{p.start} → {p.end}</div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${tone.text} bg-white`}>{p.status}</span>
                </div>
                <div className="w-full bg-white/60 rounded-full h-2 relative overflow-hidden">
                  <motion.div className={`${tone.bar} h-2 rounded-full flex items-center justify-end pr-1`}
                    initial={{ width: 0 }}
                    animate={{ width: `${p.progress}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: i * 0.1 }}>
                    <span className="text-[9px] text-white font-bold">{p.progress}%</span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { label: 'Total Projects',  value: '5',  sub: 'Active',     tone: 'from-violet-400 to-purple-500' },
          { label: 'Avg Progress',    value: '52%',sub: 'On track',   tone: 'from-emerald-400 to-teal-500' },
          { label: 'Approaching Due', value: '2',  sub: 'This week',  tone: 'from-orange-400 to-pink-500' },
        ].map(k => <KpiCard key={k.label} {...k} />)}
      </div>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────
export default function WorkPage() {
  const [activeTab, setActiveTab] = useState<WorkTab>('Overall');
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <>
      <TopBar title="Work" subtitle="Manage tasks, products, manpower, and service operations" />

      {/* Tabs */}
      <div className="mb-4 overflow-x-auto rounded-2xl border border-purple-100/70 bg-white/80 p-2 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex min-w-max items-center gap-2">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`h-10 rounded-xl px-4 text-[12px] font-extrabold whitespace-nowrap transition ${
                activeTab === tab
                  ? 'bg-purple-100 text-purple-700 shadow-[inset_0_-2px_0_rgba(124,58,237,0.45)] dark:bg-purple-500/20 dark:text-purple-300'
                  : 'text-slate-500 hover:bg-purple-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-purple-500/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === 'Overall'              && <OverallTab            showToast={showToast} />}
          {activeTab === 'Tasks'                && <TasksTab              showToast={showToast} />}
          {activeTab === 'Estimator'            && <EstimatorTab          showToast={showToast} />}
          {activeTab === 'Part Price DOT'       && <PartPriceDOTTab       showToast={showToast} />}
          {activeTab === 'Product'              && <ProductTab            showToast={showToast} />}
          {activeTab === 'Manpower'             && <ManpowerTab           showToast={showToast} />}
          {activeTab === 'Samsung Members'      && <SamsungMembersTab     showToast={showToast} />}
          {activeTab === 'PLM Status'           && <PLMStatusTab          showToast={showToast} />}
          {activeTab === 'Projects & Timeline'  && <ProjectsTimelineTab   showToast={showToast} />}
        </motion.div>
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-500 to-violet-500 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium z-50 flex items-center gap-2"
          >
            <CheckCircle2 size={15} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
