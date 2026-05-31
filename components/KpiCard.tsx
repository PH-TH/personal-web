'use client';

import { ReactNode, useId } from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { resolveTone, toneGradient } from '@/lib/cardTones';

interface Props {
  title: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon?: ReactNode;
  iconBg?: string;       // kept for API compatibility (unused in vivid mode)
  color?: string;
  sparkData?: { v: number }[];
}

const FALLBACK_SPARK = [
  { v: 42 }, { v: 48 }, { v: 45 }, { v: 54 }, { v: 50 }, { v: 58 },
  { v: 55 }, { v: 64 }, { v: 60 }, { v: 68 }, { v: 65 }, { v: 74 },
];

export default function KpiCard({
  title,
  value,
  change,
  positive = true,
  icon,
  color = '#7c3aed',
  sparkData,
}: Props) {
  const tone = resolveTone(color);
  const gradientId = `kpi-${useId().replace(/:/g, '')}`;
  const data = sparkData ?? FALLBACK_SPARK;

  return (
    <div
      className="vivid-card group min-h-[116px] rounded-[22px] p-4 transition-all duration-200 hover:-translate-y-1"
      style={{
        background: toneGradient(tone),
        boxShadow: `0 14px 32px ${tone.glow}`,
      }}
    >
      {/* sparkle accents */}
      <span className="spark-dot" style={{ top: 14, right: 16, width: 7, height: 7 }} />
      <span className="spark-dot" style={{ top: 30, right: 30, width: 4, height: 4, opacity: 0.7 }} />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-[11px] font-bold leading-tight text-white/85">{title}</div>
          <div className="stat-num mt-2 text-[24px] font-extrabold leading-none tracking-[-0.035em] text-white drop-shadow-sm">
            {value}
          </div>
          {change && (
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/22 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
              <span>{positive ? '▲' : '▼'}</span>
              {change}
            </div>
          )}
        </div>

        {icon && (
          <div className="icon-frost flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-sm">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-2 h-9">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 0, top: 3, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke="#ffffff"
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
