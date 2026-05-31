import type {
  KpiCardData, EquityPoint, DrawdownPoint, WinLossBin,
  AssetPerf, SessionCell, ScatterPoint, StrategyPerf,
  WinrateFreq, PsychologyRow, BottomInsightCard,
} from '@/types/trading-analytics';

// ── Sparkline helpers ─────────────────────────────────────────────────────────
const upSpark = (base = 50): { v: number }[] =>
  Array.from({ length: 14 }, (_, i) => ({
    v: base + i * 2.5 + Math.sin(i * 0.8) * 6,
  }));

const downSpark = (base = 80): { v: number }[] =>
  Array.from({ length: 14 }, (_, i) => ({
    v: base - i * 3 + Math.sin(i * 0.9) * 5,
  }));

// ── KPI Cards ─────────────────────────────────────────────────────────────────
export const analyticsKpis: KpiCardData[] = [
  {
    label: 'Net P&L',
    labelTh: 'กำไรสุทธิ',
    value: '$18,742.31',
    change: '+18.42%',
    positive: true,
    iconName: 'dollar',
    accentColor: '#10b981',
    iconBg: '#d1fae5',
    sparkColor: '#10b981',
    sparkData: upSpark(40),
  },
  {
    label: 'Win Rate',
    labelTh: 'อัตราชนะ',
    value: '61.54%',
    change: '+5.21%',
    positive: true,
    iconName: 'trophy',
    accentColor: '#f59e0b',
    iconBg: '#fef3c7',
    sparkColor: '#10b981',
    sparkData: upSpark(52),
  },
  {
    label: 'Expectancy',
    labelTh: 'ค่าคาดหวัง',
    value: '$42.31',
    change: '+12.36%',
    positive: true,
    iconName: 'target',
    accentColor: '#06b6d4',
    iconBg: '#cffafe',
    sparkColor: '#10b981',
    sparkData: upSpark(45),
  },
  {
    label: 'Profit Factor',
    labelTh: 'กำไรต่อขาดทุน',
    value: '1.87',
    change: '+0.28R',
    positive: true,
    iconName: 'scale',
    accentColor: '#38bdf8',
    iconBg: '#e0f2fe',
    sparkColor: '#38bdf8',
    sparkData: upSpark(48),
  },
  {
    label: 'Average R',
    labelTh: 'เฉลี่ย',
    value: '1.42 R',
    change: '+0.22R',
    positive: true,
    iconName: 'bar',
    accentColor: '#10b981',
    iconBg: '#d1fae5',
    sparkColor: '#10b981',
    sparkData: upSpark(50),
  },
  {
    label: 'Max Drawdown',
    labelTh: 'DD สูงสุด',
    value: '-12.35%',
    change: '-2.11%',
    positive: false,
    iconName: 'shield',
    accentColor: '#f43f5e',
    iconBg: '#ffe4e6',
    sparkColor: '#f43f5e',
    sparkData: downSpark(75),
  },
];

// ── Equity Curve ──────────────────────────────────────────────────────────────
export const equityPoints: EquityPoint[] = [
  { date: '26 ธ.ค.', equity: 82000,  buyhold: 78000 },
  { date: '12 ม.ค.', equity: 88500,  buyhold: 80500 },
  { date: '26 ม.ค.', equity: 86000,  buyhold: 82000 },
  { date: '9 ก.พ.',  equity: 94000,  buyhold: 84000 },
  { date: '23 ก.พ.', equity: 98500,  buyhold: 86000 },
  { date: '9 มี.ค.', equity: 103000, buyhold: 87500 },
  { date: '23 มี.ค.', equity: 108000, buyhold: 89000 },
  { date: '6 เม.ย.', equity: 105000, buyhold: 88500 },
  { date: '20 เม.ย.', equity: 114000, buyhold: 91500 },
  { date: '4 พ.ค.', equity: 119000, buyhold: 93000 },
  { date: '18 พ.ค.', equity: 124000, buyhold: 95000 },
  { date: '25 พ.ค.', equity: 127450, buyhold: 96200 },
];

// ── Drawdown ──────────────────────────────────────────────────────────────────
export const drawdownPoints: DrawdownPoint[] = [
  { date: '26 ธ.ค.', dd: -1.2 },
  { date: '12 ม.ค.', dd: -3.8 },
  { date: '26 ม.ค.', dd: -5.2 },
  { date: '9 ก.พ.',  dd: -2.1 },
  { date: '23 ก.พ.', dd: -6.4 },
  { date: '9 มี.ค.', dd: -9.2 },
  { date: '23 มี.ค.', dd: -12.35 },
  { date: '6 เม.ย.', dd: -7.1 },
  { date: '20 เม.ย.', dd: -3.9 },
  { date: '4 พ.ค.',  dd: -2.4 },
  { date: '18 พ.ค.', dd: -4.62 },
  { date: '25 พ.ค.', dd: -4.62 },
];

// ── Win / Loss Distribution ───────────────────────────────────────────────────
export const winLossBins: WinLossBin[] = [
  { label: '<-3R',      wins: 2,  losses: 18 },
  { label: '-3R–-2R',   wins: 5,  losses: 26 },
  { label: '-2R–-1R',   wins: 8,  losses: 60 },
  { label: '-1R–0',     wins: 14, losses: 93 },
  { label: '0–1R',      wins: 92, losses: 0  },
  { label: '1R–2R',     wins: 148,losses: 0  },
  { label: '2R–3R',     wins: 58, losses: 0  },
  { label: '>3R',       wins: 12, losses: 0  },
];

// ── Asset Performance ─────────────────────────────────────────────────────────
export const assetPerfs: AssetPerf[] = [
  { asset: 'XAUUSD', pnl:  4562.31, pct:  8.27, flag: '🪙' },
  { asset: 'NAS100', pnl:  3202.12, pct:  6.32, flag: '📊' },
  { asset: 'EURUSD', pnl:  1326.45, pct:  3.21, flag: '🇪🇺' },
  { asset: 'BTCUSD', pnl: -1842.22, pct: -6.21, flag: '₿'  },
  { asset: 'GBPUSD', pnl:  -650.35, pct: -2.45, flag: '🇬🇧' },
];

// ── Session Heatmap ───────────────────────────────────────────────────────────
export const sessionCells: SessionCell[] = [
  { session: 'Asia',     morning: 0.45, midday: 0.62, afternoon: 0.38, evening: 0.51, night: 0.29 },
  { session: 'London',   morning: 0.91, midday: 1.24, afternoon: 1.11, evening: 0.67, night: 0.16 },
  { session: 'New York', morning: 1.18, midday: 1.56, afternoon: 1.36, evening: 1.18, night: 0.45 },
];

// ── MFE vs MAE Scatter ────────────────────────────────────────────────────────
const rng = (seed: number) => {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
};
const r = rng(42);
export const scatterPoints: ScatterPoint[] = Array.from({ length: 90 }, () => {
  const win = r() > 0.385;
  return {
    mae: parseFloat((r() * 7.5 + 0.1).toFixed(2)),
    mfe: parseFloat((win ? r() * 9 + 0.3 : r() * 2).toFixed(2)),
    win,
  };
});

// ── Strategy Performance ──────────────────────────────────────────────────────
export const strategyPerfs: StrategyPerf[] = [
  { name: 'Trend Following', pnl: 7842.21 },
  { name: 'Breakout',        pnl: 4021.14 },
  { name: 'Range Trading',   pnl: 2612.35 },
  { name: 'Scalping',        pnl: 1782.12 },
];

// ── Winrate Frequency ─────────────────────────────────────────────────────────
export const winrateFreqs: WinrateFreq[] = [
  { label: 'เทรดมากกว่า 20 ครั้ง/เดือน',   count: 64, pct: 28.85 },
  { label: '10–20 ครั้ง/เดือน',             count: 61, pct: 27.03 },
  { label: 'ต่ำกว่า 10 ครั้ง/เดือน',        count: 47, pct: 16.92 },
  { label: 'เดือนขาดทุนต่อเนื่อง',           count: 41, pct: 14.04 },
  { label: 'วันเทรดผิดแผน',                  count: 22, pct: 11.19 },
];

// ── Psychology Influence ──────────────────────────────────────────────────────
export const psychologyRows: PsychologyRow[] = [
  { emotion: 'มั่นใจ (Confident)', emoji: '💪', trades: 144, winRate: 67.4, pnl:  7521.11, pct: 28.1, color: '#10b981' },
  { emotion: 'ใจเย็น (Calm)',       emoji: '😊', trades: 132, winRate: 60.2, pnl:  3112.23, pct: 24.6, color: '#38bdf8' },
  { emotion: 'กลัว (Afraid)',        emoji: '😨', trades:  98, winRate: 42.2, pnl: -1842.32, pct: 19.1, color: '#f97316' },
  { emotion: 'หุนหัน (Impulsive)',   emoji: '⚡', trades:  76, winRate: 34.2, pnl: -2314.21, pct: 14.8, color: '#f43f5e' },
  { emotion: 'โลภ (Greedy)',         emoji: '🤑', trades:  62, winRate: 31.0, pnl: -1512.56, pct: 12.3, color: '#a78bfa' },
];

// ── Asset Performance — multi-metric ─────────────────────────────────────────
export const assetPerfsByMetric: Record<string, AssetPerf[]> = {
  'Net P&L': assetPerfs,
  'Win Rate': [
    { asset: 'XAUUSD', pnl: 72, pct: 8.5,  flag: '🪙' },
    { asset: 'NAS100', pnl: 65, pct: 5.2,  flag: '📊' },
    { asset: 'EURUSD', pnl: 58, pct: 2.1,  flag: '🇪🇺' },
    { asset: 'BTCUSD', pnl: 38, pct: -8.4, flag: '₿'  },
    { asset: 'GBPUSD', pnl: 44, pct: -3.1, flag: '🇬🇧' },
  ],
  'Trades': [
    { asset: 'XAUUSD', pnl: 145, pct: 8.27,  flag: '🪙' },
    { asset: 'NAS100', pnl: 98,  pct: 6.32,  flag: '📊' },
    { asset: 'EURUSD', pnl: 76,  pct: 3.21,  flag: '🇪🇺' },
    { asset: 'BTCUSD', pnl: 62,  pct: -6.21, flag: '₿'  },
    { asset: 'GBPUSD', pnl: 43,  pct: -2.45, flag: '🇬🇧' },
  ],
};

// ── Strategy Performance — multi-metric ───────────────────────────────────────
export const strategyPerfsByMetric: Record<string, StrategyPerf[]> = {
  'Net P&L': strategyPerfs,
  'Win Rate': [
    { name: 'Trend Following', pnl: 68 },
    { name: 'Breakout',        pnl: 65 },
    { name: 'Range Trading',   pnl: 58 },
    { name: 'Scalping',        pnl: 45 },
  ],
  'R Multiple': [
    { name: 'Trend Following', pnl: 1820 },
    { name: 'Breakout',        pnl: 1450 },
    { name: 'Range Trading',   pnl: 1210 },
    { name: 'Scalping',        pnl: 870  },
  ],
};

// ── Session Heatmap — multi-metric ────────────────────────────────────────────
export const sessionCellsByMetric: Record<string, SessionCell[]> = {
  'Net P&L': sessionCells,
  'Win Rate': [
    { session: 'Asia',     morning: 0.52, midday: 0.61, afternoon: 0.48, evening: 0.55, night: 0.40 },
    { session: 'London',   morning: 0.68, midday: 0.75, afternoon: 0.72, evening: 0.60, night: 0.45 },
    { session: 'New York', morning: 0.71, midday: 0.82, afternoon: 0.78, evening: 0.70, night: 0.58 },
  ],
  'Trades': [
    { session: 'Asia',     morning: 0.18, midday: 0.24, afternoon: 0.14, evening: 0.20, night: 0.09 },
    { session: 'London',   morning: 0.35, midday: 0.48, afternoon: 0.42, evening: 0.26, night: 0.06 },
    { session: 'New York', morning: 0.45, midday: 0.60, afternoon: 0.52, evening: 0.45, night: 0.17 },
  ],
};

// ── Bottom Insight Cards ──────────────────────────────────────────────────────
export const bottomCards: BottomInsightCard[] = [
  { title: 'XAUUSD',        value: '$4,562.31',  change: '+8.27%',  positive: true  },
  { title: 'BTCUSD',        value: '-$1,842.22', change: '-6.21%',  positive: false },
  { title: 'London',        value: '$4,842.15',  change: '+6.32%',  positive: true  },
  { title: 'Asia',          value: '-$1,202.31', change: '-2.11%',  positive: false },
  { title: 'Trend Breakout',value: '$5,102.19',  change: '+7.11%',  positive: true  },
  { title: 'ราคาขาดทุน',    value: 'ช่วงเช้า',   change: '28.85%',  positive: false, warning: true },
];
