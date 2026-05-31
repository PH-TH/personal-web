'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import { cardEntrance, hoverLift } from '@/lib/animations';
import type { WinLossBin } from '@/types/trading-analytics';

interface Props { data: WinLossBin[] }

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <motion.div initial={{ opacity:0, scale:0.92 }} animate={{ opacity:1, scale:1 }}
      className="bg-white border border-purple-100 rounded-xl shadow-lg px-3 py-2 text-xs">
      <p className="text-gray-500 font-medium mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.fill }} className="font-semibold">
          {p.name === 'wins' ? 'Wins' : 'Losses'}: {p.value}
        </p>
      ))}
    </motion.div>
  );
}

export default function WinLossDistributionCard({ data }: Props) {
  const [hoveredBin, setHoveredBin] = useState<string | null>(null);
  const totalWins   = data.reduce((s, d) => s + d.wins, 0);
  const totalLosses = data.reduce((s, d) => s + d.losses, 0);
  const total       = totalWins + totalLosses;

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">การกระจายผลลัพธ์</h3>
        <span className="text-[10px] text-gray-400">Win/Loss Distribution</span>
      </div>
      <div className="flex items-center gap-4 text-[10px] text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"/>Wins</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block"/>Losses</span>
      </div>

      <div className="h-[140px] -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="22%" barGap={1} margin={{ top: 2, right: 2, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f5f3ff" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 8, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 8, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={26} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="wins"   maxBarSize={18} radius={[3,3,0,0]}
              isAnimationActive animationDuration={700}>
              {data.map((d,i) => (
                <Cell key={i}
                  fill={hoveredBin === d.label ? '#059669' : '#10b981'}
                  style={{ cursor:'pointer', transition:'fill 0.2s' }}
                  onClick={() => setHoveredBin(hoveredBin === d.label ? null : d.label)} />
              ))}
            </Bar>
            <Bar dataKey="losses" maxBarSize={18} radius={[3,3,0,0]}
              isAnimationActive animationDuration={700}>
              {data.map((d,i) => (
                <Cell key={i}
                  fill={hoveredBin === d.label ? '#dc2626' : '#f87171'}
                  style={{ cursor:'pointer', transition:'fill 0.2s' }}
                  onClick={() => setHoveredBin(hoveredBin === d.label ? null : d.label)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5 }}
        className="bg-gray-50 rounded-xl border border-gray-100 p-3 space-y-1.5"
      >
        {[
          { label:'Total Trades', val: total,       color:'text-gray-700' },
          { label:'Win',          val:`${totalWins} (${((totalWins/total)*100).toFixed(2)}%)`,   color:'text-emerald-500' },
          { label:'Loss',         val:`${totalLosses} (${((totalLosses/total)*100).toFixed(2)}%)`, color:'text-red-400' },
        ].map(r => (
          <div key={r.label} className="flex justify-between text-xs">
            <span className={`font-medium ${r.color}`}>{r.label}</span>
            <span className={`font-bold ${r.color}`}>{r.val}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
