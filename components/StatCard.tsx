'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { statusTone, toneGradient, type CardStatus } from '@/lib/cardTones';

interface Props {
  title: string;
  value: string;
  note?: string;
  status?: CardStatus;   // semantic color: good/info/warn/danger/premium/neutral
  icon?: ReactNode;
  index?: number;        // for stagger delay
}

/* ── Count-up: animates the leading numeric part of `value` whenever it changes
   (e.g. when a filter/month changes). Non-numeric values render as-is. ── */
function parseNum(v: string): number {
  const m = v.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
}

function useCountUp(target: number, duration = 700): number {
  const [cur, setCur] = useState(0);
  const fromRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (isNaN(target)) return;
    const from = isNaN(fromRef.current) ? 0 : fromRef.current;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - p) ** 3;
      setCur(from + (target - from) * eased);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);

  return cur;
}

export function useAnimatedValue(value: string): string {
  const target = parseNum(value);
  const cur = useCountUp(target);
  if (isNaN(target)) return value;
  const firstMatch = value.match(/-?[\d,]+(\.\d+)?/);
  const decimals = firstMatch?.[1] ? firstMatch[1].length - 1 : 0;
  const counted = cur.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return value.replace(/-?[\d,]+(\.\d+)?/, counted);
}

export default function StatCard({ title, value, note, status = 'info', icon, index = 0 }: Props) {
  const tone = statusTone(status);
  const displayValue = useAnimatedValue(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, boxShadow: `0 18px 40px ${tone.glow}` }}
      className="vivid-card flex min-h-[112px] flex-col justify-center rounded-[22px] p-4"
      style={{ background: toneGradient(tone), boxShadow: `0 14px 32px ${tone.glow}` }}
    >
      <span className="spark-dot" style={{ top: 14, right: 16, width: 7, height: 7 }} />
      <span className="spark-dot" style={{ top: 30, right: 30, width: 4, height: 4, opacity: 0.7 }} />

      <div className="flex items-center justify-between gap-2">
        <div className="text-[11px] font-bold text-white/85">{title}</div>
        {icon && (
          <div className="icon-frost flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/25 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]">
            {icon}
          </div>
        )}
      </div>

      <div className="stat-num mt-2 text-[24px] font-extrabold leading-none tracking-[-0.035em] text-white drop-shadow-sm">
        {displayValue}
      </div>

      {note && <div className="mt-1.5 text-[11px] font-semibold text-white/85">{note}</div>}
    </motion.div>
  );
}
