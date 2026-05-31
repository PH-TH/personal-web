'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { DollarSign, Trophy, Target, Scale, BarChart2, ShieldAlert } from 'lucide-react';
import { cardEntrance, hoverLift } from '@/lib/animations';
import { resolveTone, toneGradient } from '@/lib/cardTones';
import type { KpiCardData } from '@/types/trading-analytics';

const ICONS: Record<string, React.ReactNode> = {
  dollar: <DollarSign size={14} strokeWidth={2.5} />,
  trophy: <Trophy      size={14} strokeWidth={2.5} />,
  target: <Target      size={14} strokeWidth={2.5} />,
  scale:  <Scale       size={14} strokeWidth={2.5} />,
  bar:    <BarChart2   size={14} strokeWidth={2.5} />,
  shield: <ShieldAlert size={14} strokeWidth={2.5} />,
};

/* Extract leading number from "$18,742.31", "61.54%", "-12.35%", "1.42 R" */
function parseNum(v: string): number {
  const raw = v.replace(/[^0-9.-]/g, '').replace(/^-+/, m => m.slice(0, 1));
  const n = parseFloat(raw);
  return isNaN(n) ? 0 : n;
}

/* Reconstruct display string: swap the matched digits with the counted value */
function formatDisplay(template: string, counted: string): string {
  // Replace the first contiguous digit block (incl. decimal) with counted
  return template.replace(/[\d,]+\.?\d*/, counted.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
}

function useCountUp(target: number, duration = 850): number {
  const [cur, setCur] = useState(0);
  const raf = useRef<number | undefined>(undefined);
  const t0  = useRef<number | undefined>(undefined);

  useEffect(() => {
    t0.current = undefined;
    const step = (ts: number) => {
      if (!t0.current) t0.current = ts;
      const prog = Math.min((ts - t0.current) / duration, 1);
      const ease = 1 - (1 - prog) ** 3;
      setCur(ease * target);
      if (prog < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target, duration]);

  return cur;
}

interface Props { data: KpiCardData; index?: number }

export default function AnalyticsKpiCard({ data, index = 0 }: Props) {
  const { label, labelTh, value, change, positive, iconName, accentColor, sparkData } = data;
  const numTarget  = Math.abs(parseNum(value));
  const counted    = useCountUp(numTarget);
  const decimals   = numTarget % 1 !== 0 ? 2 : 0;
  const displayVal = formatDisplay(value, counted.toFixed(decimals));
  const gradId     = `spark-${index}`;
  const tone       = resolveTone(accentColor);

  return (
    <motion.div
      variants={cardEntrance}
      {...hoverLift}
      whileTap={{ scale: 0.97 }}
      className="vivid-card rounded-2xl flex flex-col px-4 pt-4 pb-3 gap-0.5 cursor-pointer"
      style={{ background: toneGradient(tone), boxShadow: `0 12px 28px ${tone.glow}` }}
    >
      {/* sparkle accents */}
      <span className="spark-dot" style={{ top: 12, right: 14, width: 6, height: 6 }} />
      <span className="spark-dot" style={{ top: 26, right: 26, width: 3.5, height: 3.5, opacity: 0.7 }} />

      {/* Label row */}
      <div className="flex items-start justify-between gap-1">
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-white leading-tight truncate" style={{ fontFamily: 'var(--font-sans)' }}>
            {label}
          </p>
          <p className="text-[10px] text-white/70 leading-tight truncate">({labelTh})</p>
        </div>
        <motion.div
          className="icon-frost flex-shrink-0 w-[30px] h-[30px] rounded-[10px] flex items-center justify-center mt-0.5 bg-white/25 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
          whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.4 } }}
        >
          {ICONS[iconName]}
        </motion.div>
      </div>

      {/* Value — large stat number */}
      <p
        className="text-[21px] font-extrabold leading-tight mt-1 text-white drop-shadow-sm"
        style={{ fontFamily: 'var(--font-num)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}
      >
        {displayVal}
      </p>

      {/* Change indicator */}
      <div className="mt-0.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/22 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
          <motion.span
            animate={{ y: [0, positive ? -2 : 2, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          >
            {positive ? '▲' : '▼'}
          </motion.span>
          {change}
        </span>
      </div>

      {/* Sparkline */}
      <div className="h-9 -mx-1 mt-1.5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData} margin={{ top: 1, right: 2, left: 2, bottom: 1 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#ffffff" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <Area
              type="monotone" dataKey="v"
              stroke="#ffffff" strokeWidth={2}
              fill={`url(#${gradId})`}
              dot={false}
              isAnimationActive animationDuration={1000} animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
