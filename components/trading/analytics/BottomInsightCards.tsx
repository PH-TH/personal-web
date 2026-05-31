'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { staggerContainer, cardEntrance } from '@/lib/animations';
import type { BottomInsightCard } from '@/types/trading-analytics';

interface Props { data: BottomInsightCard[]; onSelect?: (title: string | null) => void }

export default function BottomInsightCards({ data, onSelect }: Props) {
  const [active, setActive] = useState<string | null>(null);

  function handleClick(title: string) {
    const next = active === title ? null : title;
    setActive(next);
    onSelect?.(next);
  }

  return (
    <motion.div
      variants={staggerContainer} initial="hidden" animate="visible"
      className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3"
    >
      {data.map((card, i) => {
        const isActive = active === card.title;
        return (
          <motion.div
            key={i}
            variants={cardEntrance}
            onClick={() => handleClick(card.title)}
            whileHover={{ y: -5, boxShadow: '0 8px 24px rgba(124,92,191,0.14)' }}
            whileTap={{ scale: 0.96 }}
            className={`rounded-2xl border shadow-sm px-4 py-3.5 flex flex-col gap-1.5 cursor-pointer transition-all ${
              isActive
                ? 'border-purple-400 bg-purple-50 ring-2 ring-purple-200'
                : card.warning
                ? 'border-orange-200 bg-orange-50 hover:border-orange-300'
                : card.positive
                ? 'border-purple-50 bg-white hover:border-purple-200'
                : 'border-red-50 bg-white hover:border-red-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-semibold ${
                isActive ? 'text-purple-700' : card.warning ? 'text-orange-600' : 'text-gray-600'
              }`}>
                {card.title}
              </span>
              <motion.div animate={{ rotate: isActive ? 360 : 0 }} transition={{ duration: 0.4 }}>
                {card.warning
                  ? <AlertTriangle size={13} className="text-orange-400" />
                  : card.positive
                  ? <TrendingUp    size={13} className={isActive ? 'text-purple-500' : 'text-emerald-400'} />
                  : <TrendingDown  size={13} className="text-red-400" />}
              </motion.div>
            </div>
            <p className={`text-base font-bold leading-tight ${
              isActive ? 'text-purple-700' : card.warning ? 'text-orange-500' : card.positive ? 'text-gray-900' : 'text-red-500'
            }`}>
              {card.value}
            </p>
            <p className={`text-[11px] font-semibold ${
              isActive ? 'text-purple-500' : card.warning ? 'text-orange-400' : card.positive ? 'text-emerald-500' : 'text-red-400'
            }`}>
              {card.warning ? '⚠ ' : card.positive ? '▲ ' : '▼ '}{card.change}
            </p>
            {isActive && (
              <motion.div initial={{ scaleX:0 }} animate={{ scaleX:1 }}
                className="h-0.5 bg-purple-400 rounded-full mt-1" style={{ transformOrigin:'left' }} />
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
