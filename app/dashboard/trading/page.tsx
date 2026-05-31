'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import TopBar from '@/components/TopBar';
import OverviewTab from './tabs/OverviewTab';
import FundingTab from './tabs/FundingTab';
import JournalTab from './tabs/JournalTab';
import AnalyticsTab from './tabs/AnalyticsTab';
import StrategyTab from './tabs/StrategyTab';
import BacktestTab from './tabs/BacktestTab';
import RiskTab from './tabs/RiskTab';
import ReviewTab from './tabs/ReviewTab';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'funding', label: 'Funding' },
  { id: 'journal', label: 'Journal' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'backtest', label: 'Backtest' },
  { id: 'risk', label: 'Risk' },
  { id: 'review', label: 'Review' },
] as const;

type TradingTab = (typeof TABS)[number]['id'];

const META: Record<TradingTab, { title: string; subtitle: string }> = {
  overview: {
    title: 'Trading Overview',
    subtitle: 'ติดตามทุน ผลงาน และสุขภาพการเทรดรายเดือน',
  },
  funding: {
    title: 'Funding & Prop Accounts',
    subtitle: 'ติดตามบัญชีทุนสอบ กฎสำคัญ และผลตอบแทน',
  },
  journal: {
    title: 'Trade Journal',
    subtitle: 'บันทึกการเข้าออก อารมณ์ และบทเรียนจากแต่ละดีล',
  },
  analytics: {
    title: 'Deep Analytics',
    subtitle: 'เจาะลึกสินทรัพย์ ช่วงเวลา กลยุทธ์ และจุดอ่อน',
  },
  strategy: {
    title: 'Strategy Playbook',
    subtitle: 'จัดการ Playbook กฎเข้าออก และกลยุทธ์ที่ควรโฟกัส',
  },
  backtest: {
    title: 'Backtest Lab',
    subtitle: 'ทดสอบกลยุทธ์ตั้งแต่ Jan-May 2026 และจำลอง Prop Firm',
  },
  risk: {
    title: 'Risk Manager',
    subtitle: 'คำนวณขนาดสัญญา คุม Drawdown และ Exposure',
  },
  review: {
    title: 'Weekly Review',
    subtitle: 'สรุปผลงานรายสัปดาห์ วินัย และแผนปรับปรุง',
  },
};

function isTradingTab(value: string | null): value is TradingTab {
  return Boolean(value && TABS.some((tab) => tab.id === value));
}

export default function TradingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryTab = searchParams.get('tab');
  const tab = isTradingTab(queryTab) ? queryTab : 'overview';

  const meta = META[tab];

  const handleTabChange = (nextTab: TradingTab) => {
    router.replace(`/dashboard/trading?tab=${nextTab}`, { scroll: false });
  };

  return (
    <div className="trading-premium min-w-0 max-w-full overflow-hidden">
      <TopBar title="Trading" subtitle={meta.subtitle} />

      <div className="mb-4 overflow-x-auto rounded-2xl border border-purple-100/70 bg-white/80 p-2 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex min-w-max items-center gap-2">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`h-10 rounded-xl px-4 text-[12px] font-extrabold whitespace-nowrap transition ${
                  active
                    ? 'bg-purple-100 text-purple-700 shadow-[inset_0_-2px_0_rgba(124,58,237,0.45)] dark:bg-purple-500/20 dark:text-purple-300'
                    : 'text-slate-500 hover:bg-purple-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-purple-500/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {tab === 'overview' && <OverviewTab />}
        {tab === 'funding' && <FundingTab />}
        {tab === 'journal' && <JournalTab />}
        {tab === 'analytics' && <AnalyticsTab />}
        {tab === 'strategy' && <StrategyTab />}
        {tab === 'backtest' && <BacktestTab />}
        {tab === 'risk' && <RiskTab />}
        {tab === 'review' && <ReviewTab />}
      </motion.div>
    </div>
  );
}
