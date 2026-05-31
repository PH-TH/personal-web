'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Trash2, CalendarDays } from 'lucide-react';
import {
  REFLECTION_SECTIONS, EMPTY_REFLECTION, getEntry, saveEntry, deleteEntry,
  type JournalReflection,
} from '@/lib/journalStore';

interface Props {
  open: boolean;
  dayKey: string;       // e.g. "2025-05-20"
  dayLabel: string;     // e.g. "20 May 2025"
  onClose: () => void;
  onSaved?: (dayKey: string) => void;
  onDeleted?: (dayKey: string) => void;
}

export default function JournalEntryModal({ open, dayKey, dayLabel, onClose, onSaved, onDeleted }: Props) {
  const [data, setData] = useState<JournalReflection>(EMPTY_REFLECTION);
  const [existing, setExisting] = useState(false);

  useEffect(() => {
    if (!open) return;
    const e = getEntry(dayKey);
    setData(e ?? EMPTY_REFLECTION);
    setExisting(!!e);
  }, [open, dayKey]);

  function handleSave() {
    saveEntry(dayKey, data);
    onSaved?.(dayKey);
    onClose();
  }
  function handleDelete() {
    deleteEntry(dayKey);
    onDeleted?.(dayKey);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} />

          {/* panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-[#191a2c]"
          >
            {/* header */}
            <div className="flex items-center justify-between px-5 py-4 text-white"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                  <CalendarDays size={17} />
                </span>
                <div>
                  <div className="text-sm font-bold leading-tight">Daily Reflection</div>
                  <div className="text-[11px] text-white/80">{dayLabel}</div>
                </div>
              </div>
              <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 transition">
                <X size={16} />
              </button>
            </div>

            {/* body */}
            <div className="max-h-[58vh] overflow-y-auto px-5 py-4 space-y-3">
              {REFLECTION_SECTIONS.map((s) => (
                <div key={s.key}>
                  <label className="flex items-center gap-1.5 text-[13px] font-bold text-gray-800 dark:text-gray-100">
                    <span>{s.emoji}</span>{s.title}
                  </label>
                  <p className="mb-1.5 text-[10.5px] leading-snug text-gray-400">{s.hint}</p>
                  <textarea
                    rows={2}
                    value={data[s.key]}
                    onChange={(e) => setData((p) => ({ ...p, [s.key]: e.target.value }))}
                    placeholder={s.placeholder}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-purple-400 dark:border-white/10 dark:bg-[#14162a] dark:text-gray-100"
                  />
                </div>
              ))}
            </div>

            {/* footer */}
            <div className="flex items-center justify-between gap-2 border-t border-gray-100 px-5 py-3 dark:border-white/10">
              {existing ? (
                <button onClick={handleDelete}
                  className="flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-[12px] font-semibold text-red-500 hover:bg-red-50 transition dark:border-red-500/30">
                  <Trash2 size={13} /> ลบ
                </button>
              ) : <span />}
              <div className="flex items-center gap-2">
                <button onClick={onClose}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-[12px] font-semibold text-gray-500 hover:bg-gray-50 transition dark:border-white/10">
                  ยกเลิก
                </button>
                <button onClick={handleSave}
                  className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-[12px] font-bold text-white transition hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }}>
                  <Save size={13} /> บันทึก
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
