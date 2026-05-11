# QuantLab

QuantLab is a personal mutual fund investment analysis tool that will grow into a quantitative research laboratory for portfolio analysis, simulations, macroeconomic research, and experimental quantitative finance.

The first implementation target is **Phase 1: Mutual Fund Starter Lab**.

## Workspace

```text
apps/web             Next.js dashboard and research UI
apps/api             NestJS API and job orchestration layer
packages/quant-engine C++ analytics engine
packages/shared      Shared TypeScript domain types
infra                Docker Compose and deployment scaffolding
docs                 Implementation notes and roadmap
```

## Quick Start

Install dependencies:

```bash
npm install
```

Run the dashboard:

```bash
npm run dev
```

Run the API:

```bash
npm run dev:api
```

Build and run the C++ sample analytics engine:

```bash
npm run quant:sample
```

## Phase 1 Scope

- Portfolio allocation tracking
- Transaction history model
- Mutual fund analytics: CAGR, annualized return, volatility, Sharpe ratio, max drawdown
- DCA and lump-sum simulation
- NAV, growth, drawdown, and allocation visualizations
