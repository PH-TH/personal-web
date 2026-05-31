'use client';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { cardEntrance, hoverLift } from '@/lib/animations';
import type { EquityPoint } from '@/types/trading-analytics';

interface Props { data: EquityPoint[] }

const RANGES = [
  { label: '1M', points: 3 },
  { label: '3M', points: 6 },
  { label: '5M', points: 12 },
  { label: '1Y', points: 12 },
  { label: 'ALL', points: 12 },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="bg-white border border-purple-100 rounded-xl shadow-lg px-3 py-2.5 text-xs"
    >
      <p className="text-gray-400 mb-1 font-medium">{label}</p>
      <p className="font-bold text-purple-700">Equity: ${payload[0]?.value?.toLocaleString()}</p>
      {payload[1] && <p className="text-gray-400 mt-0.5">Buy&Hold: ${payload[1]?.value?.toLocaleString()}</p>}
    </motion.div>
  );
}

export default function EquityCurveCard({ data }: Props) {
  const [range, setRange] = useState('5M');
  const points = RANGES.find(r => r.label === range)?.points ?? 12;
  const filtered = useMemo(() => data.slice(-points), [data, points]);
  const latest   = filtered[filtered.length - 1]?.equity ?? 0;

  return (
    <motion.div
      variants={cardEntrance}
      {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">เส้นทุนรวม (Equity Curve)</h3>
          <div className="flex items-center gap-4 mt-1.5">
            <span className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <span className="w-5 h-0.5 rounded bg-purple-500 inline-block" />Equity
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <span className="w-5 h-0 border-t-2 border-dashed border-gray-300 inline-block" />Buy &amp; Hold
            </span>
          </div>
        </div>
        {/* Range pills */}
        <div className="flex bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex-shrink-0">
          {RANGES.map(r => (
            <motion.button
              key={r.label}
              onClick={() => setRange(r.label)}
              whileTap={{ scale: 0.93 }}
              className={`px-2.5 py-1.5 text-[10px] font-medium transition-colors relative ${
                range === r.label ? 'text-white' : 'text-gray-400 hover:text-purple-600'
              }`}
            >
              {range === r.label && (
                <motion.span
                  layoutId="rangeActive"
                  className="absolute inset-0 bg-purple-600 rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{r.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Value badge */}
      <div className="flex justify-end">
        <motion.span
          key={latest}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold text-purple-700 bg-purple-50 border border-purple-100 rounded-xl px-3 py-1"
        >
          ${latest.toLocaleString()}
        </motion.span>
      </div>

      {/* Chart */}
      <div className="h-[165px] -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filtered} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7c5cbf" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#7c5cbf" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
            <YAxis tickFormatter={v => `${(v / 1000).toFixed(0)}K`} tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={36} domain={['auto', 'auto']} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotoneX" dataKey="equity"  stroke="#7c5cbf" strokeWidth={2}   fill="url(#eqGrad)" dot={false} activeDot={{ r: 4, fill: '#7c5cbf', strokeWidth: 2, stroke: '#fff' }} isAnimationActive animationDuration={600} />
            <Area type="monotoneX" dataKey="buyhold" stroke="#c4b5fd" strokeWidth={1.5} strokeDasharray="6 4" fill="none" dot={false} activeDot={false} isAnimationActive animationDuration={600} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
