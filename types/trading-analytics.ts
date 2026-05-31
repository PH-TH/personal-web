export interface KpiCardData {
  label: string;
  labelTh: string;
  value: string;
  change: string;
  positive: boolean;
  iconName: string;
  accentColor: string;
  iconBg: string;
  sparkColor: string;
  sparkData: { v: number }[];
}

export interface EquityPoint {
  date: string;
  equity: number;
  buyhold: number;
}

export interface DrawdownPoint {
  date: string;
  dd: number;
}

export interface WinLossBin {
  label: string;
  wins: number;
  losses: number;
}

export interface AssetPerf {
  asset: string;
  pnl: number;
  pct: number;
  flag?: string;
}

export interface SessionCell {
  session: string;
  morning: number;
  midday: number;
  afternoon: number;
  evening: number;
  night: number;
}

export interface ScatterPoint {
  mae: number;
  mfe: number;
  win: boolean;
}

export interface StrategyPerf {
  name: string;
  pnl: number;
}

export interface WinrateFreq {
  label: string;
  count: number;
  pct: number;
}

export interface PsychologyRow {
  emotion: string;
  emoji: string;
  trades: number;
  winRate: number;
  pnl: number;
  pct: number;
  color: string;
}

export interface BottomInsightCard {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  warning?: boolean;
  icon?: string;
}
