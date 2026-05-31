'use client';
import { CheckCircle2, Circle, Play, BarChart2, Flame, Trophy, ArrowRight, AlertTriangle, Pencil, CheckCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, SectionTitle, ProgressBar, Dropdown, Tag } from '../ui';
import { habitStatus, STATUS_TEXT, weeklyCompletion, streak, streakCalendar, LEVEL_COLORS, type Habit, type Metrics } from '@/data/habit-health-mock';
import { useState } from 'react';

interface Props {
  habits: Habit[];
  metrics: Metrics;
  toggleHabit: (id: string) => void;
  setHabitValue: (id: string, v: number) => void;
  onCheckin: () => void;
}

export default function ChecklistTab({ habits, metrics, toggleHabit, setHabitValue, onCheckin }: Props) {
  const [range, setRange] = useState('This Week');
  const completed = habits.filter((h) => h.value >= h.goal).length;
  const pct = Math.round((completed / habits.length) * 100);
  const overdue = habits.filter((h) => h.value <= 0).slice(0, 1);

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      {/* Left — checklist */}
      <Card>
        <SectionTitle title="Today Habit Checklist" subtitle="Your daily habits and targets" info={false}
          right={<span className="text-[11px] font-bold text-slate-400">{habits.length} habits</span>} />
        <div className="space-y-2">
          {habits.map((h) => {
            const st = habitStatus(h);
            const done = h.value >= h.goal;
            return (
              <div key={h.id} className="flex items-center gap-3 rounded-xl border border-slate-100 px-3 py-2.5 dark:border-white/10">
                <button onClick={() => toggleHabit(h.id)} className="flex-shrink-0">
                  {done ? <CheckCircle2 size={20} className="text-emerald-500" /> : <Circle size={20} className="text-slate-300" />}
                </button>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-base dark:bg-white/5">{h.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className={`text-[13px] font-bold text-slate-800 dark:text-slate-100 ${done ? 'line-through opacity-60' : ''}`}>{h.name}</div>
                  <div className="text-[11px] text-slate-400">{h.value} / {h.goal} {h.unit}</div>
                </div>
                <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${STATUS_TEXT[st]}`}>{st}</span>
                <button onClick={() => setHabitValue(h.id, h.value + Math.max(1, Math.round(h.goal / 4)))} className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:border-emerald-300 hover:text-emerald-500 dark:border-white/10"><Play size={12} /></button>
                <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 dark:border-white/10"><BarChart2 size={12} /></button>
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-3 dark:border-white/10 dark:bg-white/5">
          <div className="mb-1 flex items-center justify-between text-[12px] font-bold">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300"><Trophy size={14} className="text-amber-500" /> {completed} of {habits.length} habits completed</span>
            <span className="text-emerald-600">{pct}%</span>
          </div>
          <ProgressBar value={pct} />
        </div>
      </Card>

      {/* Middle — streak + check-in */}
      <div className="flex flex-col gap-4">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-500 dark:bg-orange-500/15"><Flame size={18} /></div>
              <div>
                <div className="text-[15px] font-extrabold text-slate-800 dark:text-slate-100">Streak Power</div>
                <div className="text-[11px] text-slate-400">Keep the momentum going!</div>
              </div>
            </div>
            <button className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-500 dark:border-white/10">View Streak History ›</button>
          </div>
          <div className="flex items-end justify-between">
            <div className="text-[44px] font-extrabold leading-none text-emerald-600">{streak.current} <span className="text-[16px] font-bold text-slate-400">days</span></div>
            <span className="flex items-center gap-1 text-[12px] font-bold text-slate-500"><Trophy size={13} className="text-amber-500" /> Best: {streak.best} days</span>
          </div>
          <div className="mt-3 mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{streak.current} days toward a 30-day review streak</span><span>{streak.progress}%</span>
          </div>
          <ProgressBar value={streak.progress} />
          <div className="mt-4 text-[12px] font-bold text-slate-600 dark:text-slate-300">Your Streak Calendar</div>
          <div className="mt-2 grid grid-cols-7 gap-1">
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => <div key={d} className="text-center text-[10px] font-bold text-slate-400">{d}</div>)}
            {streakCalendar.map((lvl, i) => <div key={i} className="aspect-square rounded-md" style={{ background: LEVEL_COLORS[lvl] }} />)}
          </div>
          <Legend />
        </Card>

        <Card>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15">💚</div>
            <div>
              <div className="text-[14px] font-extrabold text-slate-800 dark:text-slate-100">Today Health Check-in</div>
              <div className="text-[11px] text-slate-400">Quick daily check-in to track your health</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[['⚖️','Weight',`${metrics.weight} kg`],['🌙','Sleep',`${metrics.sleepHours} hrs`],['💧','Water',`${metrics.hydration * 1000} ml`],['😊','Mood',metrics.mood],['⚡','Energy',metrics.energy],['📝','Notes','Add note']].map(([ic,l,v]) => (
              <div key={l} className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5 dark:border-white/10 dark:bg-white/5">
                <div className="text-[10px] font-bold text-slate-400">{ic} {l}</div>
                <div className="mt-0.5 text-[13px] font-extrabold text-slate-800 dark:text-slate-100">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold">
            <span className="flex items-center gap-1 text-slate-400"><CheckCircle size={12} className="text-emerald-500" /> Checked in 08:45 AM</span>
            <button onClick={onCheckin} className="flex items-center gap-1 text-emerald-600"><Pencil size={11} /> Edit Check-in</button>
          </div>
        </Card>
      </div>

      {/* Right — trends + overdue */}
      <div className="flex flex-col gap-4">
        <Card>
          <SectionTitle title="Habit Trends" subtitle="Track your progress over time" info={false}
            right={<Dropdown value={range} onChange={setRange} options={['This Week','This Month']} />} />
          <div className="text-[11px] font-bold text-slate-500">Completion Rate (%)</div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={weeklyCompletion} margin={{ top: 8, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.12)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Line dataKey="rate" type="monotone" stroke="#16a34a" strokeWidth={2.4} dot={{ r: 3, fill: '#16a34a' }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 text-[11px] font-bold text-slate-500">Total Completions</div>
          <ResponsiveContainer width="100%" height={110}>
            <BarChart data={weeklyCompletion} margin={{ top: 8, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.12)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="total" fill="#3b82f6" radius={[5, 5, 0, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle title="Overdue & Upcoming" subtitle="Stay on top of what matters" info={false}
            right={<button className="text-[11px] font-bold text-emerald-600">View All</button>} />
          {overdue.length > 0 && (
            <div className="mb-3 rounded-xl border border-rose-100 bg-rose-50/70 p-3 dark:border-rose-500/20 dark:bg-rose-500/10">
              <div className="mb-1 flex items-center justify-between text-[11px] font-bold"><span className="text-rose-500">Overdue</span><span className="text-rose-400">{overdue.length} habit</span></div>
              {overdue.map((h) => (
                <div key={h.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><span>{h.icon}</span><div><div className="text-[12px] font-bold text-slate-700 dark:text-slate-200">{h.name}</div><div className="text-[10px] text-rose-400">Overdue by 8 hours</div></div></div>
                  <button onClick={() => toggleHabit(h.id)} className="rounded-lg bg-rose-500 px-2.5 py-1 text-[10px] font-bold text-white">Start Now</button>
                </div>
              ))}
            </div>
          )}
          <div className="mb-1 flex items-center justify-between text-[11px] font-bold"><span className="text-slate-600 dark:text-slate-300">Upcoming Reminders</span><span className="text-slate-400">3 today</span></div>
          {[['🧘','Meditation','09:00 AM'],['💧','Drink Water','12:30 PM'],['📖','Read Book','03:00 PM']].map(([ic,n,t]) => (
            <div key={n} className="flex items-center justify-between py-1.5">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-600 dark:text-slate-300"><span>{ic}</span>{n}</span>
              <span className="text-[11px] font-bold text-slate-400">{t}</span>
            </div>
          ))}
          <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <div><div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">Suggested Next Action</div><div className="text-[11px] text-slate-500 dark:text-slate-400">Take a 10-minute walk to boost your daily activity streak.</div></div>
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><ArrowRight size={14} /></div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Legend() {
  return (
    <div className="mt-3 flex flex-wrap gap-3 text-[10px] font-semibold text-slate-400">
      {['No Data','Missed','Partial','Completed','Perfect'].map((l, i) => (
        <span key={l} className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: LEVEL_COLORS[i] }} />{l}</span>
      ))}
    </div>
  );
}
