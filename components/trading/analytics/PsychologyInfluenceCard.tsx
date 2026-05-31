'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { cardEntrance, hoverLift, rowStagger, rowEntrance } from '@/lib/animations';
import type { PsychologyRow } from '@/types/trading-analytics';

interface Props { data: PsychologyRow[] }

const METRICS = ['Net P&L', 'Win Rate', 'Trades'];


export default function PsychologyInfluenceCard({ data }: Props) {
  const [metric,    setMetric]    = useState('Net P&L');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [selected,  setSelected]  = useState<string | null>(null);

  function cellValue(r: PsychologyRow) {
    if (metric === 'Win Rate') return `${r.winRate}%`;
    if (metric === 'Trades')   return `${r.trades}`;
    return `${r.pnl >= 0 ? '+' : ''}$${Math.abs(r.pnl).toLocaleString()}`;
  }

  function cellColor(r: PsychologyRow) {
    if (metric === 'Win Rate') return r.winRate >= 50 ? 'text-emerald-500' : 'text-red-400';
    if (metric === 'Trades')   return 'text-gray-700';
    return r.pnl >= 0 ? 'text-emerald-500' : 'text-red-400';
  }

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Psychology Influence</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">อิทธิพลของจิตวิทยา</p>
        </div>
        <select value={metric} onChange={e => setMetric(e.target.value)}
          className="text-[10px] border border-purple-100 rounded-lg px-2 py-1.5 text-gray-600 focus:outline-none bg-white cursor-pointer">
          {METRICS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      <div className="flex gap-3">
        {/* Table */}
        <div className="flex-1 min-w-0">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-gray-400 font-medium pb-1.5">Emotion</th>
                <th className="text-right text-gray-400 font-medium pb-1.5">Trades</th>
                <th className="text-right text-gray-400 font-medium pb-1.5">Win%</th>
                <th className="text-right text-gray-400 font-medium pb-1.5">
                  {metric === 'Trades' ? 'Count' : metric === 'Win Rate' ? 'Rate' : 'P&L'}
                </th>
              </tr>
            </thead>
            <motion.tbody variants={rowStagger} initial="hidden" animate="visible">
              {data.map((r, i) => {
                const isSelected = selected === r.emotion;
                const isActive   = activeIdx === i;
                return (
                  <motion.tr key={r.emotion} variants={rowEntrance}
                    onClick={() => setSelected(isSelected ? null : r.emotion)}
                    onMouseEnter={() => setActiveIdx(i)}
                    onMouseLeave={() => setActiveIdx(null)}
                    whileHover={{ backgroundColor: '#faf5ff' }}
                    whileTap={{ scale: 0.99 }}
                    className={`border-b border-gray-50 last:border-0 cursor-pointer rounded-lg transition-colors ${isSelected ? 'bg-purple-50' : ''}`}
                    style={{ borderLeft: isSelected ? `3px solid ${r.color}` : '3px solid transparent' }}
                  >
                    <td className="py-1.5 pl-1">
                      <span className="flex items-center gap-1.5">
                        <motion.span animate={{ scale: isActive ? 1.3 : 1 }} className="text-sm leading-none">{r.emoji}</motion.span>
                        <span className={`leading-tight truncate max-w-[72px] ${isSelected ? 'font-semibold' : 'text-gray-600'}`} style={{ color: isSelected ? r.color : undefined }}>
                          {r.emotion.split(' ')[0]}
                        </span>
                      </span>
                    </td>
                    <td className="py-1.5 text-right text-gray-500">{r.trades}</td>
                    <td className={`py-1.5 text-right font-semibold ${r.winRate >= 50 ? 'text-emerald-500' : 'text-red-400'}`}>{r.winRate}%</td>
                    <td className={`py-1.5 text-right font-bold ${cellColor(r)}`}>
                      <AnimatePresence mode="wait">
                        <motion.span key={metric}
                          initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                          transition={{ duration:0.2 }}>
                          {cellValue(r)}
                        </motion.span>
                      </AnimatePresence>
                    </td>
                  </motion.tr>
                );
              })}
            </motion.tbody>
          </table>
        </div>

        {/* Donut */}
        <div className="flex-shrink-0 w-28">
          <ResponsiveContainer width="100%" height={110}>
            <PieChart>
              <Pie data={data} dataKey="pct" nameKey="emotion" cx="50%" cy="50%"
                innerRadius={28} outerRadius={50} strokeWidth={1.5} stroke="#fff"
                onMouseEnter={(_: unknown, i: number) => setActiveIdx(i)}
                onMouseLeave={() => setActiveIdx(null)}
                isAnimationActive animationDuration={700}
              >
                {data.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number, name: string) => [`${v}%`, name]}
                contentStyle={{ fontSize: 10, borderRadius: 10, border: '1px solid #ede9ff' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {data.map(d => (
              <motion.div key={d.emotion} whileHover={{ x: 2 }}
                className="flex items-center justify-between text-[9px] cursor-pointer"
                onClick={() => setSelected(selected === d.emotion ? null : d.emotion)}>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-gray-400 truncate max-w-[55px]">{d.emotion.split(' ')[0]}</span>
                </span>
                <span className="font-semibold text-gray-600">{d.pct}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
