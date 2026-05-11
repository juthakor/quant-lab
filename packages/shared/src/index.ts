export type NavPoint = {
  date: string;
  nav: number;
};

export type AnalyticsSummary = {
  cagr: number;
  annualizedReturn: number;
  annualizedVolatility: number;
  sharpeRatio: number;
  maxDrawdown: number;
};

export type Holding = {
  symbol: string;
  name: string;
  allocation: number;
  value: number;
};

export type Transaction = {
  id: string;
  date: string;
  symbol: string;
  type: "buy" | "sell";
  units: number;
  nav: number;
};
