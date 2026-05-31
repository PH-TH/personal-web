'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { cardEntrance, hoverLift, staggerContainer, rowStagger, rowEntrance } from '@/lib/animations';
import { MoodHeatmap } from '../shared/MoodCalendar';
import BottomBar from '../shared/BottomBar';
import {
  moodTrend30, energyTrend30, correlations, themeWords, improvementThemes,
} from '@/data/mood-journal-mock';

const KPI_CARDS = [
  { label: 'Average Mood',     value: '4.2', unit: '/5',   sub: '0.7 vs last 30 days', icon: '😊', grad: ['#7c5cbf', '#a78bfa'] },
  { label: 'Average Energy',   value: '6.3', unit: '/10',  sub: '1.1 vs last 30 days', icon: '⚡', grad: ['#10b981', '#34d399'] },
  { label: 'Reflection Streak',value: '24',  unit: 'days', sub: 'Best streak: 31 days', icon: '🔥', grad: ['#f59e0b', '#fbbf24'] },
  { label: 'Money Confidence', value: '7.1', unit: '/10',  sub: '0.9 vs last 30 days', icon: '💎', grad: ['#f43f5e', '#fb7185'] },
];

const DATA_SOURCES = [
  { icon: '😊', label: 'Mood', desc: 'How you felt' },
  { icon: '⚡', label: 'Energy', desc: 'Your energy levels' },
  { icon: '🎯', label: 'Stress', desc: 'Stress & overwhelm' },
  { icon: '🎯', label: 'Focus', desc: 'Focus & productivity' },
  { icon: '🌙', label: 'Sleep', desc: 'Sleep quality & duration' },
  { icon: '💚', label: 'Gratitude', desc: 'Gratitude entries' },
  { icon: '📖', label: 'Lessons', desc: 'What you learned' },
  { icon: '💰', label: 'Money Feeling', desc: 'Feelings about money' },
  { icon: '💎', label: 'Money Belief', desc: 'Money beliefs' },
  { icon: '✨', label: 'Manifestation', desc: 'What you\'re manifesting' },
  { icon: '📊', label: 'Day Score', desc: 'Overall daily score' },
];

const INSIGHT_MOTION = [
  { icon: '✦', title: 'Chart line draw-in', desc: 'Smooth line animation' },
  { icon: '▦', title: 'Heatmap fade-in', desc: 'Cells fade in by intensity' },
  { icon: '◌', title: 'Tooltip float', desc: 'Soft, elegant tooltip' },
  { icon: '↔', title: 'Tab transition', desc: 'Slide & fade between tabs' },
  { icon: '▢', title: 'Card hover lift', desc: 'Subtle lift & glow effect' },
];

const THEME_COLORS = ['#7c5cbf', '#10b981', '#38bdf8', '#f59e0b', '#f43f5e', '#a78bfa'];

function TrendCard({ title, icon, data, color, gradId, badge }: any) {
  return (
    <motion.div variants={cardEntrance} {...hoverLift} className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-1.5">{icon} {title}</h3>
        <button className="text-[11px] text-gray-500 border border-gray-100 rounded-lg px-2 py-1 flex items-center gap-1">{badge} ▾</button>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.22} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} interval={2} />
          <YAxis tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10, border: '1px solid #ede9ff' }} />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} fill={`url(#${gradId})`}
            dot={{ r: 2.5, fill: color, strokeWidth: 0 }} activeDot={{ r: 5 }} isAnimationActive animationDuration={1000} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export default function InsightsTab() {
  const [toast, setToast] = useState('');
  function notify(m: string) { setToast(m); setTimeout(() => setToast(''), 2500); }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-4 min-w-0">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Main */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* KPI cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {KPI_CARDS.map(k => (
              <motion.div key={k.label} variants={cardEntrance} whileHover={{ y: -4 }}
                className="rounded-2xl p-4 text-white relative overflow-hidden shadow-sm"
                style={{ background: `linear-gradient(135deg,${k.grad[0]},${k.grad[1]})` }}>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-[12px] font-medium text-white/90">{k.label}</span>
                  <span className="text-lg">{k.icon}</span>
                </div>
                <div className="text-2xl font-bold leading-none">
                  {k.value}<span className="text-sm font-normal text-white/80 ml-1">{k.unit}</span>
                </div>
                <div className="text-[10px] text-white/80 mt-2">▲ {k.sub}</div>
                <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-white/10" />
              </motion.div>
            ))}
          </div>

          {/* Trends */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TrendCard title="Mood Trend" icon="😊" data={moodTrend30} color="#7c5cbf" gradId="moodTrend" badge="Last 30 Days" />
            <TrendCard title="Energy Trend" icon="⚡" data={energyTrend30} color="#38bdf8" gradId="energyTrend" badge="Last 30 Days" />
          </div>

          {/* Monthly Overview + Correlations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={cardEntrance} {...hoverLift} className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-1.5">📅 Monthly Overview</h3>
                <button className="text-[11px] text-gray-500 border border-gray-100 rounded-lg px-2 py-1">May 2025 ▾</button>
              </div>
              <MoodHeatmap />
            </motion.div>

            <motion.div variants={cardEntrance} {...hoverLift} className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1.5">🔗 Correlations <span className="text-gray-400 font-normal text-xs">(Last 30 Days)</span></h3>
              <div className="space-y-3">
                {correlations.map(c => (
                  <div key={c.labelA} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-32 flex-shrink-0 text-[11px] text-gray-600">
                      <span>{c.iconA}</span>{c.labelA}
                      <span className="text-gray-300">vs</span>
                      <span>{c.iconB}</span>{c.labelB}
                    </div>
                    <div className="flex-1 h-9">
                      <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
                          <XAxis dataKey="x" type="number" hide domain={[0, 10]} />
                          <YAxis dataKey="y" type="number" hide domain={[0, 10]} />
                          <Scatter data={c.points} fill={c.color} fillOpacity={0.6} />
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="text-right flex-shrink-0 w-16">
                      <div className="text-[12px] font-bold" style={{ color: c.color }}>r = {c.r}</div>
                      <div className="text-[9px] text-gray-400">{c.strength}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom themes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Word cloud */}
            <motion.div variants={cardEntrance} {...hoverLift}
              className="rounded-2xl border border-purple-100 shadow-sm overflow-hidden">
              <div className="px-4 py-2.5 flex items-center gap-2" style={{ background: 'linear-gradient(135deg,#7c5cbf,#a78bfa)' }}>
                <span className="text-white text-sm">⭐</span>
                <h3 className="text-[13px] font-semibold text-white">Top Themes in Reflections</h3>
              </div>
              <div className="p-4 flex flex-wrap gap-x-3 gap-y-1.5 items-center justify-center">
                {themeWords.map((t, i) => (
                  <motion.span key={t.word}
                    initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
                    whileHover={{ scale: 1.15 }}
                    className="font-bold cursor-pointer leading-none"
                    style={{
                      fontSize: `${0.7 + t.weight * 0.22}rem`,
                      color: THEME_COLORS[i % THEME_COLORS.length],
                      opacity: 0.55 + t.weight * 0.09,
                    }}>
                    {t.word}
                  </motion.span>
                ))}
              </div>
              <div className="px-4 pb-3 text-[10px] text-gray-400">⊙ Based on 86 reflections</div>
            </motion.div>

            {/* Improvement themes */}
            <motion.div variants={cardEntrance} {...hoverLift}
              className="rounded-2xl border border-orange-100 shadow-sm overflow-hidden">
              <div className="px-4 py-2.5 flex items-center gap-2" style={{ background: 'linear-gradient(135deg,#f59e0b,#fbbf24)' }}>
                <span className="text-white text-sm">💪</span>
                <h3 className="text-[13px] font-semibold text-white">Improvement Themes</h3>
              </div>
              <motion.div variants={rowStagger} initial="hidden" animate="visible" className="p-4 space-y-2.5">
                {improvementThemes.map(t => (
                  <motion.div key={t.label} variants={rowEntrance}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-gray-600">● {t.label}</span>
                      <span className="font-bold text-orange-500">{t.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div className="h-1.5 rounded-full bg-gradient-to-r from-orange-400 to-amber-400"
                        initial={{ width: 0 }} animate={{ width: `${t.pct}%` }} transition={{ duration: 0.6 }} />
                    </div>
                  </motion.div>
                ))}
                <div className="text-[10px] text-gray-400 pt-1">% of reflections mentioning this</div>
              </motion.div>
            </motion.div>

            {/* Money mindset summary */}
            <motion.div variants={cardEntrance} {...hoverLift}
              className="rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
              <div className="px-4 py-2.5 flex items-center gap-2" style={{ background: 'linear-gradient(135deg,#f43f5e,#fb7185)' }}>
                <span className="text-white text-sm">❤️</span>
                <h3 className="text-[13px] font-semibold text-white">Money Mindset Summary</h3>
              </div>
              <div className="p-4 space-y-2.5 text-[11px]">
                {[
                  { icon: '❤️', label: 'Top Money Emotion', val: 'Hopeful' },
                  { icon: '🚫', label: 'Dominant Money Belief', val: 'I can grow my wealth' },
                  { icon: '🎯', label: 'Most Common Focus', val: 'Financial freedom' },
                  { icon: '💡', label: 'Money Mindset Score', val: '7.1 /10' },
                ].map(r => (
                  <div key={r.label} className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-1.5">{r.icon} {r.label}</span>
                    <span className="font-semibold text-gray-700">{r.val}</span>
                  </div>
                ))}
                <div className="text-[10px] text-emerald-500 pt-1">▲ 0.9 vs last 30 days</div>
              </div>
            </motion.div>
          </div>

          <BottomBar saveLabel="Save Insights View" onClear={() => notify('ล้างมุมมองแล้ว')} onSave={() => notify('บันทึก Insights View สำเร็จ!')} />
        </div>

        {/* Side panels */}
        <div className="flex flex-col gap-4">
          {/* Data Sources */}
          <motion.div variants={cardEntrance} className="bg-white rounded-2xl border border-purple-50 shadow-sm overflow-hidden">
            <div className="px-4 py-3 flex items-center gap-2" style={{ background: 'linear-gradient(135deg,#7c5cbf,#a78bfa)' }}>
              <span className="text-white text-sm">📊</span>
              <h3 className="text-sm font-semibold text-white">Data Sources</h3>
            </div>
            <div className="p-4">
              <p className="text-[10px] text-gray-400 mb-3">Insights are powered by your daily entries.</p>
              <motion.ul variants={rowStagger} initial="hidden" animate="visible" className="space-y-2.5">
                {DATA_SOURCES.map(d => (
                  <motion.li key={d.label} variants={rowEntrance} className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center text-sm flex-shrink-0">{d.icon}</span>
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-gray-700 leading-tight">{d.label}</div>
                      <div className="text-[10px] text-gray-400 leading-tight">{d.desc}</div>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="text-[10px] text-gray-400 mt-3 pt-3 border-t border-gray-50 flex items-center gap-1">↻ Updated just now</div>
            </div>
          </motion.div>
        </div>
      </div>

      {toast && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 bg-emerald-500 text-white text-xs font-semibold px-5 py-3 rounded-2xl shadow-xl z-50">
          ✓ {toast}
        </motion.div>
      )}
    </motion.div>
  );
}
