'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { ChevronLeft, ChevronRight, FileText, MousePointerClick } from 'lucide-react';
import { cardEntrance, hoverLift, staggerContainer } from '@/lib/animations';
import MoodCalendar from '../shared/MoodCalendar';
import BottomBar from '../shared/BottomBar';
import JournalEntryModal from '../JournalEntryModal';
import {
  calendarFilters, weeklyMoodTrend, weeklyEnergyTrend, previousEntries,
  MOODS,
} from '@/data/mood-journal-mock';
import type { MoodLevel } from '@/types/mood-journal';

const FILTER_COLORS: Record<string, string> = {
  Mood: '#7c5cbf', Energy: '#38bdf8', Tags: '#10b981', Journal: '#a78bfa',
  Money: '#f59e0b', Habit: '#10b981', Attachments: '#f43f5e', Score: '#6b7280',
};

const TODAY_FILL_IN = [
  { label: 'Mood & Energy Check-in', desc: 'Log how you feel and your energy.' },
  { label: 'Daily Reflection',       desc: 'Write about your day, learnings, and gratitude.' },
  { label: 'Money Mindset Quick Check', desc: 'Note money thoughts, wins, lessons.' },
  { label: 'End-of-Day Summary',     desc: 'Score your day and set tomorrow\'s intention.' },
];

const INTERACTION_NOTES = [
  { icon: '↔', title: 'Tab underline slide', desc: 'Smooth active tab transition' },
  { icon: '○', title: 'Calendar hover glow', desc: 'Subtle glow on date hover' },
  { icon: '✦', title: 'Chart draw-in',       desc: 'Animated line rendering' },
  { icon: '✧', title: 'Autosave shimmer',    desc: 'Soft shimmer on autosave' },
  { icon: '▢', title: 'Card hover lift',     desc: 'Gentle lift on card hover' },
];

function MiniTrend({ data, color, gradId }: { data: typeof weeklyMoodTrend; color: string; gradId: string }) {
  return (
    <ResponsiveContainer width="100%" height={110}>
      <AreaChart data={data} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} domain={[0, 10]} />
        <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10, border: '1px solid #ede9ff' }} />
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#${gradId})`}
          dot={{ r: 3, fill: color, strokeWidth: 0 }} isAnimationActive animationDuration={800} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const JOURNAL_FIELDS = [
  { key: 'happened', icon: '📝', label: 'What happened today?', ph: 'Share your day...' },
  { key: 'learn',    icon: '📖', label: 'What did you learn?',  ph: 'Key lessons and takeaways...' },
  { key: 'went',     icon: '⭐', label: 'What went well?',      ph: 'Wins and highlights...' },
  { key: 'improve',  icon: '📈', label: 'What should improve?', ph: 'Areas to improve...' },
  { key: 'gratitude',icon: '💚', label: 'Gratitude',            ph: 'What are you grateful for?' },
  { key: 'tomorrow', icon: '🎯', label: 'Tomorrow intention',   ph: 'What is your focus for tomorrow?' },
];

export default function TodayTab() {
  const [activeFilters, setActiveFilters] = useState<string[]>(['Mood', 'Energy', 'Tags', 'Journal']);
  const [mood, setMood] = useState<MoodLevel>(4);
  const [energy, setEnergy] = useState(7);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');

  function toggleFilter(f: string) {
    setActiveFilters(p => p.includes(f) ? p.filter(x => x !== f) : [...p, f]);
  }
  function notify(m: string) { setToast(m); setTimeout(() => setToast(''), 2500); }
  function handleSave() { notify('บันทึก Journal วันนี้สำเร็จ!'); }
  function handleClear() { setFields({}); setMood(4); setEnergy(7); notify('ล้างฟอร์มแล้ว'); }

  const [modalDay, setModalDay] = useState<number | null>(null);
  const [savedVersion, setSavedVersion] = useState(0);
  const dayKey = modalDay ? `2025-05-${String(modalDay).padStart(2, '0')}` : '';
  const dayLabel = modalDay ? `${modalDay} May 2025` : '';

  const dayScore = +(((mood / 5) * 5 + (energy / 10) * 5)).toFixed(1);

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-4 min-w-0">
      <div className="flex flex-col gap-4">
        {/* Main column (full width) */}
        <div className="flex flex-col gap-4">
          {/* Calendar card */}
          <motion.div variants={cardEntrance} {...hoverLift}
            className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button className="w-7 h-7 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:border-purple-200"><ChevronLeft size={14} /></button>
                <h3 className="text-base font-bold text-gray-800">May 2025</h3>
                <button className="w-7 h-7 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:border-purple-200"><ChevronRight size={14} /></button>
              </div>
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-purple-600 bg-purple-50 px-3 py-1.5 rounded-lg">
                <MousePointerClick size={13} /> คลิกวันที่เพื่อบันทึก Reflection
              </span>
            </div>

            {/* Filter chips */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-[11px] text-gray-400 font-medium">Show on Calendar:</span>
              {calendarFilters.map(f => {
                const on = activeFilters.includes(f);
                const c = FILTER_COLORS[f];
                return (
                  <button key={f} onClick={() => toggleFilter(f)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition border"
                    style={on
                      ? { background: c + '18', color: c, borderColor: c + '40' }
                      : { background: '#fff', color: '#9ca3af', borderColor: '#f0f0f0' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: on ? c : '#d1d5db' }} />
                    {f}
                  </button>
                );
              })}
            </div>

            <MoodCalendar
              key={savedVersion}
              showEnergyBar={activeFilters.includes('Energy')}
              showJournalDot={activeFilters.includes('Journal')}
              onSelectDay={(day) => setModalDay(day)}
            />
          </motion.div>

          {/* Weekly trends + previous entries */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div variants={cardEntrance} {...hoverLift} className="bg-white rounded-2xl border border-purple-50 shadow-sm p-4">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-[13px] font-semibold text-gray-700">😊 Weekly Mood Trend</h4>
                <span className="text-[12px] font-bold text-purple-600">6.8 /10</span>
              </div>
              <MiniTrend data={weeklyMoodTrend} color="#7c5cbf" gradId="moodMini" />
            </motion.div>
            <motion.div variants={cardEntrance} {...hoverLift} className="bg-white rounded-2xl border border-purple-50 shadow-sm p-4">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-[13px] font-semibold text-gray-700">⚡ Weekly Energy Trend</h4>
                <span className="text-[12px] font-bold text-sky-500">7.1 /10</span>
              </div>
              <MiniTrend data={weeklyEnergyTrend} color="#38bdf8" gradId="energyMini" />
            </motion.div>
            <motion.div variants={cardEntrance} {...hoverLift} className="bg-white rounded-2xl border border-purple-50 shadow-sm p-4">
              <h4 className="text-[13px] font-semibold text-gray-700 mb-2">Previous Entries</h4>
              <div className="space-y-2">
                {previousEntries.map(e => (
                  <div key={e.date} className="flex items-center gap-2">
                    <span className="text-base">{MOODS[e.mood].emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-medium text-gray-600 leading-tight">{e.date}</div>
                      <div className="text-[10px] text-gray-400 truncate">{e.note}</div>
                    </div>
                    <span className="text-[11px] font-bold text-gray-500 flex-shrink-0">{e.score}/10</span>
                  </div>
                ))}
              </div>
              <button className="text-[11px] text-purple-600 hover:underline mt-2 flex items-center gap-1">View all entries →</button>
            </motion.div>
          </div>

          {/* Journal Entry */}
          <motion.div variants={cardEntrance}
            className="rounded-2xl border border-purple-100 shadow-sm p-5"
            style={{ background: 'linear-gradient(135deg,#faf8ff,#f5f0ff)' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-purple-900">😊 Journal Entry for May 20, 2025</h3>
              <span className="flex items-center gap-1.5 text-[11px] text-emerald-500 font-medium">
                <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 2 }}>✦</motion.span>
                Autosaved just now
              </span>
            </div>

            {/* Mood / Energy / Score row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-[11px] text-gray-500 font-medium mb-1.5 block">How are you feeling?</label>
                <div className="flex gap-1.5">
                  {[5, 4, 3, 2, 1].map(l => {
                    const m = MOODS[l as MoodLevel];
                    return (
                      <button key={l} onClick={() => setMood(l as MoodLevel)}
                        className={`flex-1 py-2 rounded-xl border text-lg transition ${mood === l ? 'border-purple-400 bg-white shadow-sm scale-105' : 'border-gray-100 bg-white/60 hover:border-purple-200'}`}>
                        {m.emoji}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="text-[11px] text-gray-500 font-medium mb-1.5 block">Energy Level</label>
                <div className="bg-white rounded-xl border border-gray-100 px-3 py-2.5">
                  <input type="range" min="0" max="10" value={energy} onChange={e => setEnergy(+e.target.value)}
                    className="w-full accent-purple-600" />
                  <div className="text-center text-[12px] font-bold text-purple-600 mt-1">{energy} /10</div>
                </div>
              </div>
              <div>
                <label className="text-[11px] text-gray-500 font-medium mb-1.5 block">Day Score</label>
                <div className="bg-white rounded-xl border border-gray-100 py-2.5 flex flex-col items-center justify-center">
                  <div className="relative w-12 h-12">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="16" fill="none" stroke="#f0ebff" strokeWidth="4" />
                      <motion.circle cx="20" cy="20" r="16" fill="none" stroke="#7c5cbf" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray={`${(dayScore / 10) * 100.5} 100.5`}
                        initial={{ strokeDasharray: '0 100.5' }} animate={{ strokeDasharray: `${(dayScore / 10) * 100.5} 100.5` }}
                        transition={{ duration: 0.8 }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[12px] font-bold text-purple-700">{dayScore}</div>
                  </div>
                  <span className="text-[9px] text-gray-400 mt-0.5">/10</span>
                </div>
              </div>
            </div>

            {/* Text fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {JOURNAL_FIELDS.map(f => (
                <div key={f.key}>
                  <label className="text-[11px] text-gray-600 font-medium mb-1 flex items-center gap-1">
                    <span>{f.icon}</span>{f.label}
                  </label>
                  <textarea rows={2} value={fields[f.key] ?? ''} onChange={e => setFields(p => ({ ...p, [f.key]: e.target.value }))}
                    placeholder={f.ph}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-[12px] focus:outline-none focus:border-purple-400 resize-none" />
                </div>
              ))}
            </div>
          </motion.div>

          <BottomBar saveLabel="Save Journal Entry" onClear={handleClear} onSave={handleSave} />
        </div>
      </div>

      {/* Day reflection modal (opens on calendar click) */}
      <JournalEntryModal
        open={modalDay !== null}
        dayKey={dayKey}
        dayLabel={dayLabel}
        onClose={() => setModalDay(null)}
        onSaved={() => { setSavedVersion((v) => v + 1); notify('บันทึก Reflection สำเร็จ!'); }}
        onDeleted={() => { setSavedVersion((v) => v + 1); notify('ลบ Reflection แล้ว'); }}
      />

      {toast && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 bg-emerald-500 text-white text-xs font-semibold px-5 py-3 rounded-2xl shadow-xl z-50">
          ✓ {toast}
        </motion.div>
      )}
    </motion.div>
  );
}
