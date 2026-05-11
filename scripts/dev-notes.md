# Development Notes

## Current Slice

The scaffold starts with static sample data in both the web app and API. The C++ engine can calculate metrics from `packages/quant-engine/sample_nav.csv`.

## Next Implementation Move

Replace duplicated sample analytics with one source of truth:

1. Add PostgreSQL schema and seed data.
2. Let the API read NAV points from storage.
3. Let the web app fetch API data instead of importing static sample data.
4. Decide whether the API calls the C++ binary directly for Phase 1 or whether TypeScript mirrors simple metrics until native bindings are justified.
