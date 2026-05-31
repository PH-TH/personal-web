'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { cardEntrance, rowStagger, rowEntrance } from '@/lib/animations';

const INSIGHTS = [
  { text: 'Net P&L รวม +18.42% จาก 7,843 Trades (ทั้งปี Buy & Hold)', positive: true },
  { text: 'Win Rate 61.54% และ Expectancy กำลังดีขึ้นทั้งสิ้นเต็มๆ', positive: true },
  { text: 'กลยุทธ์ XAUUSD และ London Session ทำผลงานดีที่สุด', positive: true },
  { text: 'ควรลดการเทรดในช่วง Asia และลดพฤติกรรม Impulsive', positive: false },
  { text: 'BTCUSD ให้ผลลัพธ์ติดลบ ควรลดขนาด position หรือพักการเทรด', positive: false },
];

export default function InsightSummaryCard() {
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.div variants={cardEntrance}
      className="rounded-2xl p-5 flex flex-col gap-3 border border-purple-200"
      style={{ background: 'linear-gradient(135deg,#ede9ff 0%,#f0f9ff 60%,#ecfdf5 100%)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-purple-600"
          >
            <Sparkles size={15} color="white" />
          </motion.div>
          <div>
            <h3 className="text-sm font-bold text-purple-900">สรุปภาพรวม &amp; Insight</h3>
            <p className="text-[10px] text-purple-400">อัปเดตล่าสุด 26 พ.ค. 2567</p>
          </div>
        </div>
        <motion.button
          onClick={() => setExpanded(e => !e)}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          className="w-7 h-7 rounded-lg bg-purple-100 flex items-center justify-center"
        >
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.28 }}>
            <ChevronDown size={14} className="text-purple-600" />
          </motion.div>
        </motion.button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.ul
            variants={rowStagger} initial="hidden" animate="visible" exit={{ opacity: 0, height: 0 }}
            className="space-y-2 overflow-hidden"
          >
            {INSIGHTS.map((ins, i) => (
              <motion.li key={i} variants={rowEntrance} className="flex items-start gap-2.5 text-xs">
                <motion.span
                  whileHover={{ scale: 1.15 }}
                  className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold
                    ${ins.positive ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'}`}
                >
                  {ins.positive ? '✓' : '!'}
                </motion.span>
                <span className={`leading-snug ${ins.positive ? 'text-gray-700' : 'text-red-600'}`}>{ins.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
