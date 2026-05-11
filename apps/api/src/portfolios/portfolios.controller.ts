import { Controller, Get } from "@nestjs/common";
import type { Holding, Transaction } from "@quantlab/shared";

@Controller("portfolios")
export class PortfoliosController {
  @Get("sample")
  getSamplePortfolio(): { holdings: Holding[]; transactions: Transaction[] } {
    return {
      holdings: [
        { symbol: "GROWTH-A", name: "Thai Growth Equity Fund", allocation: 0.42, value: 126000 },
        { symbol: "GLOBAL-B", name: "Global Quality Fund", allocation: 0.33, value: 99000 },
        { symbol: "BOND-C", name: "Income Bond Fund", allocation: 0.25, value: 75000 }
      ],
      transactions: [
        { id: "txn_001", date: "2024-01-05", symbol: "GROWTH-A", type: "buy", units: 420.14, nav: 10.0 },
        { id: "txn_002", date: "2024-02-05", symbol: "GLOBAL-B", type: "buy", units: 321.42, nav: 10.18 },
        { id: "txn_003", date: "2024-03-05", symbol: "BOND-C", type: "buy", units: 250.0, nav: 10.52 }
      ]
    };
  }
}
