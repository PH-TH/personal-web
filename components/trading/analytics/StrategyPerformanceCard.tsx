'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cardEntrance, hoverLift, rowStagger, rowEntrance } from '@/lib/animations';
import { strategyPerfsByMetric } from '@/data/trading-analytics-mock';

const METRICS = ['Net P&L', 'Win Rate', 'R Multiple'];
const MAX_VAL = { 'Net P&L': 10000, 'Win Rate': 100, 'R Multiple': 2000 };
const SUFFIX  = { 'Net P&L': '', 'Win Rate': '%', 'R Multiple': 'R' };
const PREFIX  = { 'Net P&L': '$', 'Win Rate': '', 'R Multiple': '' };

const GRAD_STOPS = [
  ['#7c5cbf','#a78bfa'],
  ['#a78bfa','#c4b5fd'],
  ['#c4b5fd','#ddd6fe'],
  ['#ddd6fe','#ede9ff'],
];

interface Props { onSelectStrategy?: (s: string | null) => void }

export default function StrategyPerformanceCard({ onSelectStrategy }: Props) {
  const [metric,   setMetric]   = useState('Net P&L');
  const [selected, setSelected] = useState<string | null>(null);

  const data   = strategyPerfsByMetric[metric] ?? strategyPerfsByMetric['Net P&L'];
  const max    = MAX_VAL[metric as keyof typeof MAX_VAL] ?? 10000;
  const suffix = SUFFIX[metric as keyof typeof SUFFIX] ?? '';
  const prefix = PREFIX[metric as keyof typeof PREFIX] ?? '';

  function handleClick(name: string) {
    const next = selected === name ? null : name;
    setSelected(next);
    onSelectStrategy?.(next);
  }

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Strategy Performance</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">เปรียบเทียบกลยุทธ์</p>
        </div>
        <select value={metric} onChange={e => setMetric(e.target.value)}
          className="text-[10px] border border-purple-100 rounded-lg px-2 py-1.5 text-gray-600 focus:outline-none bg-white cursor-pointer">
          {METRICS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={metric} variants={rowStagger} initial="hidden" animate="visible" className="space-y-3">
          {data.map((s, i) => {
            const width    = Math.min((s.pnl / max) * 100, 100);
            const [fr, to] = GRAD_STOPS[i] ?? ['#7c5cbf','#a78bfa'];
            const isActive = selected === s.name;
            return (
              <motion.div key={s.name} variants={rowEntrance}
                onClick={() => handleClick(s.name)}
                whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 cursor-pointer rounded-xl px-1 py-0.5 transition-colors ${isActive ? 'bg-purple-50' : 'hover:bg-gray-50'}`}>
                <span className={`text-[11px] font-medium w-28 text-right flex-shrink-0 ${isActive ? 'text-purple-700' : 'text-gray-600'}`}>
                  {s.name}
                </span>
                <div className="flex-1 h-6 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-6 rounded-full flex items-center justify-end pr-2"
                    style={{ background: `linear-gradient(90deg,${fr},${to})`, minWidth: 56 }}
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ duration: 0.55, ease: [0.25,0.46,0.45,0.94], delay: i * 0.06 }}
                  >
                    <span className="text-[10px] text-white font-bold">
                      {prefix}{s.pnl.toLocaleString()}{suffix}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
