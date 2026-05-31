'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cardEntrance, hoverLift } from '@/lib/animations';
import { sessionCellsByMetric } from '@/data/trading-analytics-mock';

const METRICS    = ['Net P&L', 'Win Rate', 'Trades'];
const COL_LABELS = ['เช้า', 'กลางวัน', 'บ่าย', 'เย็น', 'ดึก'];

function heatStyle(v: number, metric: string): { bg: string; text: string } {
  const val = metric === 'Win Rate' ? v * 100 : v;
  if (val >= (metric === 'Win Rate' ? 75 : 1.4)) return { bg: '#059669', text: '#fff' };
  if (val >= (metric === 'Win Rate' ? 65 : 1.0)) return { bg: '#10b981', text: '#fff' };
  if (val >= (metric === 'Win Rate' ? 55 : 0.7)) return { bg: '#6ee7b7', text: '#065f46' };
  if (val >= (metric === 'Win Rate' ? 45 : 0.4)) return { bg: '#a7f3d0', text: '#064e3b' };
  if (val >= (metric === 'Win Rate' ? 35 : 0.1)) return { bg: '#d1fae5', text: '#065f46' };
  if (val >= 0) return { bg: '#f3f4f6', text: '#6b7280' };
  return { bg: '#fecdd3', text: '#881337' };
}

function fmtCell(v: number, metric: string) {
  if (metric === 'Win Rate') return `${(v * 100).toFixed(0)}%`;
  if (metric === 'Trades')   return `${(v * 100).toFixed(0)}`;
  return `${v.toFixed(2)}R`;
}

export default function SessionHeatmapCard() {
  const [metric,      setMetric]      = useState('Net P&L');
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);

  const data = sessionCellsByMetric[metric] ?? sessionCellsByMetric['Net P&L'];
  const rows = data.map(r => ({
    session: r.session,
    values:  [r.morning, r.midday, r.afternoon, r.evening, r.night],
  }));

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Session Performance</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">ผลการดำเนินงานตามช่วงเวลา</p>
        </div>
        <select value={metric} onChange={e => setMetric(e.target.value)}
          className="text-[10px] border border-purple-100 rounded-lg px-2 py-1.5 text-gray-600 focus:outline-none bg-white cursor-pointer">
          {METRICS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={metric} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}>
          <table className="w-full text-[11px] border-separate border-spacing-1">
            <thead>
              <tr>
                <th className="text-left text-[10px] text-gray-400 font-medium pb-1 pr-2 w-20">Session</th>
                {COL_LABELS.map(h => (
                  <th key={h} className="text-center text-[10px] text-gray-400 font-medium pb-1">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={row.session}>
                  <td className="text-[10px] text-gray-600 font-semibold pr-2 py-0.5">{row.session}</td>
                  {row.values.map((v, ci) => {
                    const { bg, text } = heatStyle(v, metric);
                    const key = `${ri}-${ci}`;
                    return (
                      <td key={ci} className="py-0.5">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (ri * 5 + ci) * 0.035, duration: 0.28 }}
                          whileHover={{ scale: 1.12, zIndex: 10 }}
                          onHoverStart={() => setHoveredCell(key)}
                          onHoverEnd={() => setHoveredCell(null)}
                          className="relative rounded-lg h-10 flex items-center justify-center font-bold text-[10px] cursor-pointer transition-shadow"
                          style={{
                            background: bg, color: text,
                            boxShadow: hoveredCell === key ? '0 4px 12px rgba(0,0,0,0.15)' : undefined,
                          }}
                        >
                          {fmtCell(v, metric)}
                        </motion.div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </AnimatePresence>

      {/* Scale */}
      <div className="flex items-center justify-between px-1 mt-0.5">
        <span className="text-[9px] text-red-400 font-medium">← Low</span>
        <div className="flex gap-0.5">
          {['#fda4af','#fecdd3','#d1fae5','#6ee7b7','#10b981','#059669'].map((c, i) => (
            <div key={i} className="w-6 h-2 rounded-sm" style={{ background: c }} />
          ))}
        </div>
        <span className="text-[9px] text-emerald-500 font-medium">High →</span>
      </div>
    </motion.div>
  );
}
