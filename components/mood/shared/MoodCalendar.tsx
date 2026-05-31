'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { calendarDays, calendarLeading, MOODS } from '@/data/mood-journal-mock';
import type { MoodLevel } from '@/types/mood-journal';
import { loadEntries } from '@/lib/journalStore';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface Props {
  showEnergyBar?: boolean;
  showJournalDot?: boolean;
  selectedDay?: number;
  onSelectDay?: (day: number) => void;
}

export default function MoodCalendar({
  showEnergyBar = false, showJournalDot = true, selectedDay = 20, onSelectDay,
}: Props) {
  const [selected, setSelected] = useState(selectedDay);
  const savedDays = new Set(
    Object.keys(loadEntries())
      .filter((k) => k.startsWith('2025-05-'))
      .map((k) => parseInt(k.split('-')[2], 10)),
  );

  function handleSelect(d: number) {
    setSelected(d);
    onSelectDay?.(d);
  }

  return (
    <div>
      {/* Weekday header */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map(w => (
          <div key={w} className="text-center text-[11px] font-medium text-gray-400 py-1">{w}</div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Leading prev-month days */}
        {calendarLeading.map(d => (
          <div key={`lead-${d}`} className="aspect-square rounded-xl flex items-start justify-center pt-1.5 text-[11px] text-gray-300">
            {d}
          </div>
        ))}

        {/* Month days */}
        {calendarDays.map((dy, i) => {
          const mood = dy.mood ? MOODS[dy.mood] : null;
          const isSelected = dy.day === selected;
          return (
            <motion.button
              key={dy.day}
              onClick={() => handleSelect(dy.day)}
              whileHover={{ scale: 1.04, boxShadow: '0 4px 12px rgba(124,92,191,0.15)' }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.012 }}
              className={`relative aspect-square rounded-xl border flex flex-col items-center justify-start pt-1.5 gap-0.5 transition-colors
                ${isSelected ? 'border-purple-400 bg-purple-50 ring-1 ring-purple-300' : 'border-gray-100 hover:border-purple-200 bg-white'}`}
            >
              <span className={`text-[11px] leading-none ${isSelected ? 'text-purple-700 font-bold w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center' : 'text-gray-500'}`}>
                {dy.day}
              </span>
              {mood && <span className="text-base leading-none">{mood.emoji}</span>}
              {showEnergyBar && dy.mood && (
                <div className="w-7 h-1 rounded-full overflow-hidden bg-gray-100 mt-0.5">
                  <div className="h-1 rounded-full" style={{ width: `${dy.energy * 10}%`, background: 'linear-gradient(90deg,#7c5cbf,#38bdf8)' }} />
                </div>
              )}
              {showJournalDot && dy.hasJournal && !showEnergyBar && (
                <FileText size={9} className="text-gray-300 absolute bottom-1 right-1" />
              )}
              {savedDays.has(dy.day) && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-500 ring-2 ring-white dark:ring-[#191a2c]" title="มี Reflection" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* Compact heatmap variant for Insights tab */
export function MoodHeatmap() {
  return (
    <div>
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map(w => (
          <div key={w} className="text-center text-[10px] font-medium text-gray-400">{w}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {calendarLeading.map(d => <div key={`l-${d}`} className="aspect-square" />)}
        {calendarDays.map(dy => {
          const mood = dy.mood ? MOODS[dy.mood] : null;
          return (
            <div key={dy.day}
              className="aspect-square rounded-lg flex items-center justify-center text-[10px] font-medium"
              style={{
                background: mood ? mood.bg : '#f3f4f6',
                color: mood ? mood.color : '#9ca3af',
              }}>
              {dy.day}
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-end gap-2 mt-2 text-[10px] text-gray-400">
        <span>Less</span>
        {['#ede9ff', '#ddd6fe', '#c4b5fd', '#a78bfa', '#7c5cbf'].map((c, i) => (
          <span key={i} className="w-4 h-3 rounded-sm" style={{ background: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
