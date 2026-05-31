'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RefreshCw, Filter } from 'lucide-react';

import AnalyticsKpiCard        from './AnalyticsKpiCard';
import EquityCurveCard          from './EquityCurveCard';
import DrawdownCard             from './DrawdownCard';
import WinLossDistributionCard  from './WinLossDistributionCard';
import AssetPerformanceCard     from './AssetPerformanceCard';
import SessionHeatmapCard       from './SessionHeatmapCard';
import MfeMaeCard               from './MfeMaeCard';
import StrategyPerformanceCard  from './StrategyPerformanceCard';
import WinrateFrequencyCard     from './WinrateFrequencyCard';
import PsychologyInfluenceCard  from './PsychologyInfluenceCard';
import BottomInsightCards       from './BottomInsightCards';
import InsightSummaryCard       from './InsightSummaryCard';
import NextInsightCard          from './NextInsightCard';

import {
  analyticsKpis, equityPoints, drawdownPoints, winLossBins,
  scatterPoints, winrateFreqs, psychologyRows, bottomCards,
} from '@/data/trading-analytics-mock';
import { staggerContainer, cardEntrance, pageTransition } from '@/lib/animations';

function exportReport() {
  const blob = new Blob(
    [JSON.stringify({ kpis: analyticsKpis, equity: equityPoints, totalTrades: 512 }, null, 2)],
    { type: 'application/json' },
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'analytics-report.json';
  a.click();
}

export default function AnalyticsPage() {
  const [selectedAsset,    setSelectedAsset]    = useState<string | null>(null);
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [selectedCard,     setSelectedCard]     = useState<string | null>(null);
  const [toast,            setToast]            = useState('');
  const [filterKey,        setFilterKey]        = useState(0);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  }
  function handleReset() {
    setSelectedAsset(null); setSelectedStrategy(null); setSelectedCard(null);
    setFilterKey(k => k + 1);
    showToast('รีเซ็ตตัวกรองทั้งหมดแล้ว');
  }
  function handleExport() { exportReport(); showToast('ส่งออก Analytics Report (JSON) สำเร็จ!'); }

  const hasFilter = !!(selectedAsset || selectedStrategy || selectedCard);

  return (
    <motion.div key={filterKey} variants={pageTransition} initial="hidden" animate="visible"
      className="flex flex-col gap-4 min-w-0">

      {/* ── Action Bar ── */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="min-w-0">
          {hasFilter && (
            <motion.div initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }}
              className="flex items-center gap-1.5 bg-purple-50 border border-purple-200 text-purple-600 px-3 py-1.5 rounded-xl text-xs font-medium max-w-xs truncate">
              <Filter size={11} className="flex-shrink-0" />
              <span className="truncate">
                {selectedAsset && `Asset: ${selectedAsset}`}
                {selectedStrategy && `Strategy: ${selectedStrategy}`}
                {selectedCard && `Card: ${selectedCard}`}
              </span>
            </motion.div>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <motion.button onClick={handleReset} whileHover={{ scale:1.03 }} whileTap={{ scale:0.96 }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-gray-500 bg-white border border-gray-200 rounded-xl hover:border-purple-300 hover:text-purple-600 transition">
            <RefreshCw size={11} /> Reset
          </motion.button>
          <motion.button onClick={handleExport} whileHover={{ scale:1.03, boxShadow:'0 4px 16px rgba(124,92,191,0.25)' }} whileTap={{ scale:0.96 }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-white rounded-xl"
            style={{ background:'linear-gradient(135deg,#7c5cbf,#a78bfa)' }}>
            <Download size={11} /> Export
          </motion.button>
        </div>
      </div>

      {/* ── Row 1: KPI Cards (6 across on xl, 3 on md, 2 on sm) ── */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {analyticsKpis.map((kpi, i) => (
          <AnalyticsKpiCard key={kpi.label} data={kpi} index={i} />
        ))}
      </motion.div>

      {/* ── Row 2: Equity (wide) + Drawdown + WinLoss ── */}
      {/* On mobile: stack. On md: equity full + 2 side-by-side. On lg: 4+3+3 */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-4">
        <div className="md:col-span-2 lg:col-span-4">
          <EquityCurveCard data={equityPoints} />
        </div>
        <div className="lg:col-span-3">
          <DrawdownCard data={drawdownPoints} />
        </div>
        <div className="lg:col-span-3">
          <WinLossDistributionCard data={winLossBins} />
        </div>
      </motion.div>

      {/* ── Row 3: Asset + Session + MFE/MAE ── */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AssetPerformanceCard onSelectAsset={setSelectedAsset} />
        <SessionHeatmapCard />
        <div className="md:col-span-2 lg:col-span-1">
          <MfeMaeCard data={scatterPoints} />
        </div>
      </motion.div>

      {/* ── Row 4: Strategy + Frequency + Psychology ── */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StrategyPerformanceCard onSelectStrategy={setSelectedStrategy} />
        <WinrateFrequencyCard data={winrateFreqs} />
        <div className="md:col-span-2 lg:col-span-1">
          <PsychologyInfluenceCard data={psychologyRows} />
        </div>
      </motion.div>

      {/* ── Bottom Insight Cards (6 on xl, 3 on md, 2 on sm) ── */}
      <BottomInsightCards data={bottomCards} onSelect={setSelectedCard} />

      {/* ── Summary + Next Insight ── */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><InsightSummaryCard /></div>
        <div><NextInsightCard /></div>
      </motion.div>

      {/* ── Toast ── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity:0, y:20, scale:0.9 }}
            animate={{ opacity:1, y:0,  scale:1   }}
            exit={{   opacity:0, y:10,  scale:0.95 }}
            className="fixed bottom-6 right-6 bg-emerald-500 text-white text-xs font-semibold px-5 py-3 rounded-2xl shadow-xl z-50 flex items-center gap-2"
          >
            <span>✓</span>{toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
