'use client';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { cardEntrance, hoverLift } from '@/lib/animations';
import type { DrawdownPoint } from '@/types/trading-analytics';

interface Props { data: DrawdownPoint[] }

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-red-100 rounded-xl shadow-lg px-3 py-2 text-xs"
    >
      <p className="text-gray-400 mb-1">{label}</p>
      <p className="font-bold text-red-400">DD: {payload[0]?.value?.toFixed(2)}%</p>
    </motion.div>
  );
}

export default function DrawdownCard({ data }: Props) {
  const current = data[data.length - 1]?.dd ?? 0;
  const maxDD   = Math.min(...data.map(d => d.dd));

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">Drawdown (แรงกดดันสูงสุด)</h3>
        <motion.span
          initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}
          className="text-xs font-bold text-red-400 bg-red-50 border border-red-100 rounded-xl px-3 py-1"
        >
          ปัจจุบัน {current.toFixed(2)}%
        </motion.span>
      </div>
      <div className="h-[192px] -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 44, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#fff0f2" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
            <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={38} domain={[Math.floor(maxDD - 2), 0]} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={maxDD} stroke="#f43f5e" strokeDasharray="5 3" strokeWidth={1.2}
              label={{ value: `Max ${maxDD.toFixed(2)}%`, position: 'right', fontSize: 9, fill: '#f43f5e', fontWeight: 600 }} />
            <Area type="monotoneX" dataKey="dd" stroke="#f43f5e" strokeWidth={1.8} fill="url(#ddGrad)" dot={false}
              activeDot={{ r: 4, fill: '#f43f5e', strokeWidth: 2, stroke: '#fff' }}
              isAnimationActive animationDuration={700} animationEasing="ease-out" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
