# Phase 1 Roadmap

## Milestone 1: Thin Vertical Slice

- Create workspace structure for Next.js, NestJS, shared types, and C++ engine.
- Build a dashboard with sample mutual fund analytics.
- Expose API endpoints for portfolio summaries and analytics.
- Implement C++ time-series metrics from a CSV NAV file.

## Milestone 2: Real Data Model

- Add PostgreSQL schema for portfolios, funds, NAV history, transactions, and snapshots.
- Add API CRUD endpoints for portfolios and transactions.
- Add CSV import for mutual fund NAV data.

## Milestone 3: Simulations

- Add monthly DCA simulation.
- Add lump-sum comparison.
- Add portfolio growth and drawdown charts.

## Milestone 4: Deployment

- Add Dockerfiles for web, API, and quant engine build.
- Add Docker Compose services for PostgreSQL, Redis, API, and web.
- Add production environment documentation.
