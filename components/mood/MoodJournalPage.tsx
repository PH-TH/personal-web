'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Clock, BarChart3, Lightbulb, Gem } from 'lucide-react';
import TodayTab        from './tabs/TodayTab';
import TimelineTab     from './tabs/TimelineTab';
import InsightsTab     from './tabs/InsightsTab';
import PromptsTab      from './tabs/PromptsTab';
import MoneyMindsetTab from './tabs/MoneyMindsetTab';

const TABS = [
  { id: 'today',    label: 'Today',         icon: Sun },
  { id: 'timeline', label: 'Timeline',      icon: Clock },
  { id: 'insights', label: 'Insights',      icon: BarChart3 },
  { id: 'prompts',  label: 'Prompts',       icon: Lightbulb },
  { id: 'money',    label: 'Money Mindset', icon: Gem },
];

export default function MoodJournalPage() {
  const [tab, setTab] = useState('today');

  return (
    <div>
      {/* Tab bar */}
      <div className="mb-4 overflow-x-auto rounded-2xl border border-purple-100/70 bg-white/80 p-2 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex min-w-max items-center gap-2">
          {TABS.map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`h-10 rounded-xl px-4 text-[12px] font-extrabold whitespace-nowrap transition ${
                  active
                    ? 'bg-purple-100 text-purple-700 shadow-[inset_0_-2px_0_rgba(124,58,237,0.45)] dark:bg-purple-500/20 dark:text-purple-300'
                    : 'text-slate-500 hover:bg-purple-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-purple-500/10'
                }`}>
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content — keyed re-mount with fade/slide in */}
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {tab === 'today'    && <TodayTab />}
        {tab === 'timeline' && <TimelineTab />}
        {tab === 'insights' && <InsightsTab />}
        {tab === 'prompts'  && <PromptsTab />}
        {tab === 'money'    && <MoneyMindsetTab />}
      </motion.div>
    </div>
  );
}
