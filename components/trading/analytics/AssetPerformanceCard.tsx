'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cardEntrance, hoverLift, rowStagger, rowEntrance } from '@/lib/animations';
import { assetPerfsByMetric } from '@/data/trading-analytics-mock';

const METRICS = ['Net P&L', 'Win Rate', 'Trades'];
const MAX_VAL = { 'Net P&L': 5000, 'Win Rate': 100, 'Trades': 160 };
const UNIT    = { 'Net P&L': '$', 'Win Rate': '%', 'Trades': '' };

interface Props { onSelectAsset?: (asset: string | null) => void }

export default function AssetPerformanceCard({ onSelectAsset }: Props) {
  const [metric,        setMetric]        = useState('Net P&L');
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  const data = assetPerfsByMetric[metric] ?? assetPerfsByMetric['Net P&L'];
  const max  = MAX_VAL[metric as keyof typeof MAX_VAL] ?? 5000;
  const unit = UNIT[metric as keyof typeof UNIT] ?? '';

  function handleRowClick(asset: string) {
    const next = selectedAsset === asset ? null : asset;
    setSelectedAsset(next);
    onSelectAsset?.(next);
  }

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Asset Performance</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">ผลการดำเนินงานตามสินทรัพย์</p>
        </div>
        <select value={metric} onChange={e => setMetric(e.target.value)}
          className="text-[10px] border border-purple-100 rounded-lg px-2 py-1.5 text-gray-600 focus:outline-none focus:border-purple-300 bg-white cursor-pointer">
          {METRICS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* Axis */}
      <div className="flex justify-between text-[9px] text-gray-200 px-0.5">
        <span>0</span>
        {metric === 'Net P&L' && <><span>2K</span><span>4K</span><span>6K</span><span>8K</span><span>10K</span></>}
        {metric === 'Win Rate' && <><span>25%</span><span>50%</span><span>75%</span><span>100%</span></>}
        {metric === 'Trades'   && <><span>40</span><span>80</span><span>120</span><span>160</span></>}
      </div>

      {/* Rows */}
      <AnimatePresence mode="wait">
        <motion.div key={metric} variants={rowStagger} initial="hidden" animate="visible" className="space-y-3">
          {data.map(a => {
            const positive = a.pnl >= 0;
            const width    = Math.min((Math.abs(a.pnl) / max) * 100, 100);
            const isActive = selectedAsset === a.asset;
            return (
              <motion.div
                key={a.asset}
                variants={rowEntrance}
                onClick={() => handleRowClick(a.asset)}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                className={`cursor-pointer rounded-xl transition-colors px-0 ${isActive ? 'bg-purple-50' : 'hover:bg-gray-50'}`}
              >
                <div className="flex items-center justify-between mb-1 px-1">
                  <div className="flex items-center gap-2">
                    {a.flag && <span className="text-sm leading-none">{a.flag}</span>}
                    <span className={`text-xs font-semibold ${isActive ? 'text-purple-700' : 'text-gray-700'}`}>{a.asset}</span>
                    {isActive && <span className="text-[9px] bg-purple-100 text-purple-600 px-1.5 rounded-full">selected</span>}
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-bold ${positive ? 'text-emerald-500' : 'text-red-400'}`}>
                      {positive ? '+' : ''}{unit}{Math.abs(a.pnl).toLocaleString()}
                      {metric === 'Win Rate' ? '%' : ''}
                    </span>
                    {metric === 'Net P&L' && (
                      <span className={`text-[10px] ml-1.5 ${a.pct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {a.pct >= 0 ? '+' : ''}{a.pct}%
                      </span>
                    )}
                  </div>
                </div>
                {/* Animated bar */}
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden mx-1">
                  <motion.div
                    className="h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.05 }}
                    style={{
                      background: positive
                        ? 'linear-gradient(90deg,#10b981,#34d399)'
                        : 'linear-gradient(90deg,#f87171,#fca5a5)',
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
