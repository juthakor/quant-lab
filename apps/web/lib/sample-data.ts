import type { AnalyticsSummary, Holding, NavPoint, Transaction } from "@quantlab/shared";

export const navSeries: NavPoint[] = [
  { date: "2024-01-31", nav: 10.0 },
  { date: "2024-02-29", nav: 10.18 },
  { date: "2024-03-31", nav: 10.52 },
  { date: "2024-04-30", nav: 10.31 },
  { date: "2024-05-31", nav: 10.74 },
  { date: "2024-06-30", nav: 10.92 },
  { date: "2024-07-31", nav: 11.11 },
  { date: "2024-08-31", nav: 10.96 },
  { date: "2024-09-30", nav: 11.37 },
  { date: "2024-10-31", nav: 11.58 },
  { date: "2024-11-30", nav: 11.81 },
  { date: "2024-12-31", nav: 12.06 }
];

export const analytics: AnalyticsSummary = {
  cagr: 0.206,
  annualizedReturn: 0.191,
  annualizedVolatility: 0.074,
  sharpeRatio: 2.17,
  maxDrawdown: -0.02
};

export const holdings: Holding[] = [
  { symbol: "GROWTH-A", name: "Thai Growth Equity Fund", allocation: 0.42, value: 126000 },
  { symbol: "GLOBAL-B", name: "Global Quality Fund", allocation: 0.33, value: 99000 },
  { symbol: "BOND-C", name: "Income Bond Fund", allocation: 0.25, value: 75000 }
];

export const transactions: Transaction[] = [
  { id: "txn_001", date: "2024-01-05", symbol: "GROWTH-A", type: "buy", units: 420.14, nav: 10.0 },
  { id: "txn_002", date: "2024-02-05", symbol: "GLOBAL-B", type: "buy", units: 321.42, nav: 10.18 },
  { id: "txn_003", date: "2024-03-05", symbol: "BOND-C", type: "buy", units: 250.0, nav: 10.52 }
];
