'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { cardEntrance, hoverLift, rowStagger, rowEntrance } from '@/lib/animations';
import type { WinrateFreq } from '@/types/trading-analytics';

interface Props { data: WinrateFreq[] }

const BAR_COLORS = ['#f43f5e','#f97316','#fb923c','#fbbf24','#f59e0b'];

export default function WinrateFrequencyCard({ data }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);
  const maxPct = Math.max(...data.map(d => d.pct));

  return (
    <motion.div variants={cardEntrance} {...hoverLift}
      className="bg-white rounded-2xl border border-purple-50 shadow-sm p-5 flex flex-col gap-3">
      <div>
        <h3 className="text-sm font-semibold text-gray-800">Winrate Frequency</h3>
        <p className="text-[10px] text-gray-400 mt-0.5">อัตราชนะรายเดือน</p>
      </div>

      <motion.div variants={rowStagger} initial="hidden" animate="visible" className="space-y-3">
        {data.map((d, i) => {
          const color = BAR_COLORS[i] ?? '#f43f5e';
          const barW  = (d.pct / maxPct) * 100;
          const isHov = hovered === i;
          return (
            <motion.div key={d.label} variants={rowEntrance}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ x: 2 }}
              className="cursor-pointer"
            >
              <div className="flex justify-between items-center mb-1">
                <motion.span
                  animate={{ color: isHov ? color : '#4b5563' }}
                  className="text-[10px] leading-tight max-w-[55%]"
                >
                  {d.label}
                </motion.span>
                <span className="text-[10px] font-bold" style={{ color }}>
                  {d.count} <span className="text-gray-400 font-normal">({d.pct}%)</span>
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-2 rounded-full"
                  style={{ background: color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${isHov ? Math.min(barW + 4, 100) : barW}%` }}
                  transition={{ duration: 0.5, ease: [0.25,0.46,0.45,0.94], delay: i * 0.07 }}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="text-[10px] text-gray-400 border-t border-gray-100 pt-2 mt-1"
      >
        ⚠️ ความถี่การเทรดส่งผลต่อ Win Rate และ Drawdown โดยตรง
      </motion.p>
    </motion.div>
  );
}
