import { Injectable } from "@nestjs/common";
import type { AnalyticsSummary, NavPoint } from "@quantlab/shared";

@Injectable()
export class AnalyticsService {
  getSampleAnalytics(): { nav: NavPoint[]; summary: AnalyticsSummary } {
    const nav: NavPoint[] = [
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

    return {
      nav,
      summary: calculateAnalytics(nav, 0.03)
    };
  }
}

function calculateAnalytics(nav: NavPoint[], riskFreeRate: number): AnalyticsSummary {
  const returns = nav.slice(1).map((point, index) => point.nav / nav[index].nav - 1);
  const totalReturn = nav.at(-1)!.nav / nav[0].nav - 1;
  const years = nav.length / 12;
  const cagr = Math.pow(1 + totalReturn, 1 / years) - 1;
  const averageMonthlyReturn = returns.reduce((sum, value) => sum + value, 0) / returns.length;
  const annualizedReturn = Math.pow(1 + averageMonthlyReturn, 12) - 1;
  const variance =
    returns.reduce((sum, value) => sum + Math.pow(value - averageMonthlyReturn, 2), 0) /
    Math.max(1, returns.length - 1);
  const annualizedVolatility = Math.sqrt(variance) * Math.sqrt(12);
  const sharpeRatio = (annualizedReturn - riskFreeRate) / annualizedVolatility;

  let peak = nav[0].nav;
  let maxDrawdown = 0;
  for (const point of nav) {
    peak = Math.max(peak, point.nav);
    maxDrawdown = Math.min(maxDrawdown, point.nav / peak - 1);
  }

  return {
    cagr,
    annualizedReturn,
    annualizedVolatility,
    sharpeRatio,
    maxDrawdown
  };
}
