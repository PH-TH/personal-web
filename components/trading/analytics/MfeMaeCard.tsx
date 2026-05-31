'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import { cardEntrance, hoverLift } from '@/lib/animations';
import type { ScatterPoint } from '@/types/trading-analytics';

interface Props { data: ScatterPoint[] }

type FilterMode = 'all' | 'win' | 'loss';

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload as ScatterPoint;
  if (!d) return null;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="bg-white border border-purple-100 rounded-xl shadow-lg px-3 py-2 text-xs">
      <p className={`font-bold ${d.win ? 'text-emerald-500' : 'text-red-400'}`}>{d.win ? '✓ Win' : '✗ Loss'}</p>
      <p className="text-gray-500">MFE: +{d.mfe}R</p>
      <p className="text-gray-500">MAE: -{d.mae}R</p>
    </motion.div>
  );
}

const FILTERS: { key: FilterMode; label: string; color: string }[] = [
  { key: 'all',  label: 'All',  color: '#7c5cbf' },
  { key: 'win',  label: 'Win',  color: '#10b981' },
  { key: 'loss', label: 'Loss', color: '#f43f5e' },
];

export default function MfeMaeCard({ data }: Props) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visible = filter === 'all' ? data : data.filter(d => filter === 'win' ? d.win : !d.win);
  const wins    = data.filter(d => d.win);
  const losses  = data.filter(d => !d.win);
  const avgMfe  = (wins.reduce((s, d) => s + d.mfe, 0) / (wins.length || 1)).toFixed(2);
  const avgMae  = (losses.reduce((s, d) => s + d.mae, 0) / (losses.length || 1)).toFixed(2);

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">MFE vs MAE Analysis</h3>
        {/* Filter pills */}
        <div className="flex bg-gray-50 border border-gray-100 rounded-xl overflow-hidden">
          {FILTERS.map(f => (
            <motion.button key={f.key} onClick={() => setFilter(f.key)} whileTap={{ scale: 0.93 }}
              className={`px-2.5 py-1 text-[10px] font-medium transition-colors relative ${
                filter === f.key ? 'text-white' : 'text-gray-400 hover:text-gray-600'
              }`}>
              {filter === f.key && (
                <motion.span layoutId="mfePill"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: f.color }}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className="relative z-10">{f.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 text-[10px] text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"/>กำไร (Win)</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"/>ขาดทุน (Loss)</span>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 h-[168px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 4, right: 4, left: 0, bottom: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f3ff" />
              <XAxis dataKey="mae" name="MAE" type="number" tick={{ fontSize: 8, fill: '#9ca3af' }} axisLine={false} tickLine={false}
                label={{ value: 'MAE (R)', position: 'insideBottom', offset: -8, fontSize: 9, fill: '#9ca3af' }} domain={[0, 8]} />
              <YAxis dataKey="mfe" name="MFE" type="number" tick={{ fontSize: 8, fill: '#9ca3af' }} axisLine={false} tickLine={false}
                label={{ value: 'MFE (R)', angle: -90, position: 'insideLeft', fontSize: 9, fill: '#9ca3af' }} domain={[0, 10]} width={30} />
              <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
              <ReferenceLine stroke="#e5e7eb" segment={[{ x: 0, y: 0 }, { x: 8, y: 8 }]} strokeDasharray="4 3" strokeWidth={1} />
              <Scatter data={visible} isAnimationActive animationDuration={400}>
                {visible.map((d, i) => (
                  <Cell key={i} fill={d.win ? '#10b981' : '#f87171'} fillOpacity={0.7} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        {/* Stats */}
        <div className="flex-shrink-0 w-20 flex flex-col gap-3 justify-center">
          <div>
            <p className="text-[9px] text-gray-400 leading-tight">เฉลี่ย MFE (Wins)</p>
            <motion.p key={avgMfe} initial={{ opacity:0,y:-4}} animate={{opacity:1,y:0}} className="text-sm font-bold text-emerald-500">+{avgMfe}R</motion.p>
          </div>
          <div>
            <p className="text-[9px] text-gray-400 leading-tight">เฉลี่ย MAE (Losses)</p>
            <motion.p key={avgMae} initial={{ opacity:0,y:-4}} animate={{opacity:1,y:0}} className="text-sm font-bold text-red-400">-{Math.abs(parseFloat(avgMae)).toFixed(2)}R</motion.p>
          </div>
          <div className="border-t border-gray-100 pt-2">
            <p className="text-[9px] text-gray-400 leading-tight">R Multiple เฉลี่ย</p>
            <p className="text-sm font-bold text-purple-600">+1.42R</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
