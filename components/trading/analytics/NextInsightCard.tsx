'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { cardEntrance, rowStagger, rowEntrance } from '@/lib/animations';

const INITIAL_RECS = [
  { text: 'เพิ่มการเทรดช่วง London และ New York', done: false },
  { text: 'ปรับปรุง Strategy Breakout & Scalping',  done: false },
  { text: 'ลดจำนวนเทรดหลังแพ้ต่อเนื่อง',            done: false },
  { text: 'ทดสอบกลยุทธ์ในช่วงเวลาที่ Win Rate สูง',  done: false },
  { text: 'ลดการเทรดตอนอารมณ์ Impulsive / Greedy',  done: false },
];

export default function NextInsightCard() {
  const [recs, setRecs] = useState(INITIAL_RECS);
  const doneCount = recs.filter(r => r.done).length;

  function toggle(i: number) {
    setRecs(prev => prev.map((r, idx) => idx === i ? { ...r, done: !r.done } : r));
  }

  return (
    <motion.div variants={cardEntrance}
      className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-orange-100"
          >
            <ArrowRight size={15} className="text-orange-500" />
          </motion.div>
          <div>
            <h3 className="text-sm font-bold text-gray-800">Next Insight / คำแนะนำต่อไป</h3>
            <p className="text-[10px] text-gray-400">สิ่งที่ควรทำต่อไป</p>
          </div>
        </div>
        {/* Progress pill */}
        <span className="text-[10px] font-semibold text-orange-500 bg-orange-50 border border-orange-200 rounded-lg px-2 py-0.5">
          {doneCount}/{recs.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-1.5 rounded-full"
          style={{ background: 'linear-gradient(90deg,#f97316,#fb923c)' }}
          animate={{ width: `${(doneCount / recs.length) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Recs — clickable checkboxes */}
      <motion.ul variants={rowStagger} initial="hidden" animate="visible" className="space-y-2">
        {recs.map((r, i) => (
          <motion.li key={i} variants={rowEntrance}
            onClick={() => toggle(i)}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-start gap-2.5 text-xs cursor-pointer group"
          >
            <motion.span
              animate={{
                background: r.done ? '#f97316' : 'transparent',
                borderColor: r.done ? '#f97316' : '#fed7aa',
              }}
              className="flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-colors"
            >
              <AnimatePresence>
                {r.done && (
                  <motion.span
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <Check size={10} color="white" strokeWidth={3} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.span>
            <span className={`leading-snug pt-0.5 transition-colors ${r.done ? 'line-through text-gray-300' : 'text-gray-600 group-hover:text-orange-600'}`}>
              {r.text}
            </span>
          </motion.li>
        ))}
      </motion.ul>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.02, boxShadow: '0 4px 16px rgba(249,115,22,0.3)' }}
        whileTap={{ scale: 0.97 }}
        className="mt-1 w-full py-2.5 rounded-xl text-xs font-semibold text-white"
        style={{ background: 'linear-gradient(135deg,#f97316,#fb923c)' }}
      >
        พัฒนาแผนการเทรด →
      </motion.button>
    </motion.div>
  );
}
