'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Star, XCircle, Flame, CalendarDays, LayoutGrid, TrendingUp, Smile } from 'lucide-react';
import { Card, SectionTitle, Dropdown, Segmented } from '../ui';
import {
  heatLevel, LEVEL_COLORS, LEVEL_LABELS, heatmapSummary, dayOfWeek,
  type Habit, type Note,
} from '@/data/habit-health-mock';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const NOTE_ICON: Record<string, { i: string; c: string }> = {
  good: { i: '🙂', c: 'bg-emerald-50 text-emerald-500' },
  bad: { i: '🙁', c: 'bg-rose-50 text-rose-500' },
  water: { i: '💧', c: 'bg-blue-50 text-blue-500' },
  neutral: { i: '😐', c: 'bg-amber-50 text-amber-500' },
};

export default function HeatmapTab({ habits, notes }: { habits: Habit[]; notes: Note[] }) {
  const [view, setView] = useState<'status' | 'pct' | 'mood'>('status');

  return (
    <div className="space-y-4">
      {/* filter bar */}
      <Card className="!p-3">
        <div className="flex flex-wrap items-center gap-3">
          <FilterChip label="Month" value="May 2025" />
          <FilterChip label="Category" value="All Categories" />
          <FilterChip label="Status" value="All Statuses" />
          <div className="ml-auto">
            <Segmented
              value={view}
              onChange={(v) => setView(v as 'status' | 'pct' | 'mood')}
              options={[
                { key: 'status', label: 'Status', icon: <LayoutGrid size={13} /> },
                { key: 'pct', label: 'Completion %', icon: <TrendingUp size={13} /> },
                { key: 'mood', label: 'Mood Overlay', icon: <Smile size={13} /> },
              ]}
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_360px]">
        {/* Heatmap grid */}
        <Card>
          <SectionTitle title="Habit Heatmap" subtitle="Daily view of your habit consistency this month."
            right={<div className="flex items-center gap-1"><IconBtn><ChevronLeft size={14} /></IconBtn><span className="flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-bold text-slate-500 dark:border-white/10"><CalendarDays size={12} /> May 2025</span><IconBtn><ChevronRight size={14} /></IconBtn></div>} />
          <div className="overflow-x-auto">
            <div className="min-w-[760px]">
              <div className="mb-1 grid" style={{ gridTemplateColumns: '120px repeat(31, 1fr)' }}>
                <div />
                {DAYS.map((d) => <div key={d} className="text-center text-[8px] font-bold text-slate-400">{d}</div>)}
              </div>
              {habits.map((h, hi) => (
                <div key={h.id} className="mb-1 grid items-center" style={{ gridTemplateColumns: '120px repeat(31, 1fr)' }}>
                  <div className="truncate pr-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">{h.name}</div>
                  {DAYS.map((d) => {
                    const lvl = heatLevel(hi, d);
                    return <div key={d} className="mx-[1px] aspect-square rounded-[3px]" style={{ background: LEVEL_COLORS[lvl], border: lvl === 0 ? '1px solid #e2e8f0' : 'none' }} title={`${h.name} · Day ${d}: ${LEVEL_LABELS[lvl]}`} />;
                  })}
                </div>
              ))}
            </div>
          </div>
          <Legend />
        </Card>

        {/* Summary + mini calendar */}
        <div className="flex flex-col gap-4">
          <Card>
            <SectionTitle title="Heatmap Summary" subtitle="" info />
            {[
              { icon: <CheckCircle2 size={15} className="text-emerald-500" />, label: 'Total Active Habits', value: heatmapSummary.totalActive },
              { icon: <Star size={15} className="text-emerald-500" />, label: 'Perfect Days (All Habits)', value: heatmapSummary.perfectDays },
              { icon: <XCircle size={15} className="text-rose-400" />, label: 'Missed Logs', value: heatmapSummary.missedLogs },
              { icon: <Flame size={15} className="text-orange-500" />, label: 'Best Streak (All Habits)', value: `${heatmapSummary.bestStreak} days` },
              { icon: <CalendarDays size={15} className="text-blue-500" />, label: 'This Month Completion', value: `${heatmapSummary.monthCompletion}%` },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between border-b border-slate-50 py-2 last:border-0 dark:border-white/5">
                <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-600 dark:text-slate-300">{r.icon}{r.label}</span>
                <span className="text-[13px] font-extrabold text-emerald-600">{r.value}</span>
              </div>
            ))}
          </Card>

          <Card>
            <div className="mb-2 flex items-center justify-between"><IconBtn><ChevronLeft size={13} /></IconBtn><span className="text-[13px] font-extrabold text-slate-700 dark:text-slate-200">May 2025 Overview</span><IconBtn><ChevronRight size={13} /></IconBtn></div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => <div key={d} className="text-[9px] font-bold text-slate-400">{d}</div>)}
              {[28,29,30].map((d) => <div key={`p${d}`} className="py-1.5 text-[10px] text-slate-300">{d}</div>)}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
                const lvl = d <= 23 ? ((d * 7) % 5) : 0;
                return <div key={d} className="rounded-md py-1.5 text-[10px] font-bold" style={{ background: lvl ? LEVEL_COLORS[lvl] : 'transparent', color: lvl >= 3 ? '#fff' : '#64748b' }}>{d}</div>;
              })}
              <div className="py-1.5 text-[10px] text-slate-300">1</div>
            </div>
            <Legend small />
          </Card>
        </div>
      </div>

      {/* bottom row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <SectionTitle title="Habit Consistency by Habit" subtitle="Average completion rate this month" />
          <div className="space-y-2.5">
            {[...habits].sort((a, b) => b.consistency - a.consistency).map((h) => (
              <div key={h.id}>
                <div className="mb-1 flex justify-between text-[11px] font-bold"><span className="text-slate-600 dark:text-slate-300">{h.name}</span><span className="text-emerald-600">{h.consistency}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400" style={{ width: `${h.consistency}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Day-of-Week Completion Pattern" subtitle="Average completion rate by day" />
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={dayOfWeek} margin={{ top: 20, right: 6, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.12)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip formatter={(v: number) => [`${v}%`, 'Completion']} />
              <Bar dataKey="value" fill="#22c55e" radius={[6, 6, 0, 0]} maxBarSize={30}>
                <LabelList dataKey="value" position="top" formatter={(v: number) => `${v}%`} fontSize={10} fill="#16a34a" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle title="Recent Notes & Remarks" subtitle="" info right={<button className="text-[11px] font-bold text-emerald-600">View all</button>} />
          <div className="space-y-2">
            {notes.map((n) => {
              const ni = NOTE_ICON[n.mood];
              return (
                <div key={n.id} className="flex items-start gap-2.5 rounded-xl border border-slate-100 p-2.5 dark:border-white/10">
                  <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-sm dark:bg-white/5 ${ni.c}`}>{ni.i}</span>
                  <div className="min-w-0 flex-1"><div className="text-[12px] font-medium text-slate-700 dark:text-slate-200">{n.text}</div></div>
                  <span className="flex-shrink-0 text-[10px] font-semibold text-slate-400">{n.time}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

function FilterChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[12px] font-bold text-slate-500 dark:text-slate-400">{label}</span>
      <span className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] font-bold text-slate-600 dark:border-white/10 dark:bg-[#14162a] dark:text-slate-200">{value} <ChevronRight size={12} className="rotate-90 text-slate-300" /></span>
    </div>
  );
}
function IconBtn({ children }: { children: React.ReactNode }) {
  return <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:border-emerald-300 dark:border-white/10">{children}</button>;
}
function Legend({ small }: { small?: boolean }) {
  return (
    <div className={`mt-3 flex flex-wrap gap-3 ${small ? 'text-[9px]' : 'text-[10px]'} font-semibold text-slate-400`}>
      {LEVEL_LABELS.map((l, i) => (
        <span key={l} className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: LEVEL_COLORS[i], border: i === 0 ? '1px solid #e2e8f0' : 'none' }} />{l}</span>
      ))}
    </div>
  );
}
