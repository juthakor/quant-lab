import { BarChart3, BriefcaseBusiness, Database, FlaskConical, LineChart, Plus } from "lucide-react";
import { analytics, holdings, navSeries, transactions } from "@/lib/sample-data";

const formatPercent = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 1
  }).format(value);

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export default function DashboardPage() {
  const maxNav = Math.max(...navSeries.map((point) => point.nav));
  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <LineChart size={20} aria-hidden="true" />
          </div>
          QuantLab
        </div>
        <nav className="nav" aria-label="Primary">
          <a className="active" href="#">
            <BriefcaseBusiness size={17} aria-hidden="true" />
            Portfolio
          </a>
          <a href="#">
            <BarChart3 size={17} aria-hidden="true" />
            Analytics
          </a>
          <a href="#">
            <FlaskConical size={17} aria-hidden="true" />
            Simulations
          </a>
          <a href="#">
            <Database size={17} aria-hidden="true" />
            Data
          </a>
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="eyebrow">Phase 1 Mutual Fund Starter Lab</div>
            <h1>Portfolio Research Dashboard</h1>
          </div>
          <div className="actions">
            <button className="button" type="button">
              <Database size={16} aria-hidden="true" />
              Import NAV
            </button>
            <button className="button primary" type="button">
              <Plus size={16} aria-hidden="true" />
              Add Transaction
            </button>
          </div>
        </header>

        <section className="grid" aria-label="Portfolio summary">
          <div className="panel span-3">
            <div className="metric-label">Portfolio Value</div>
            <div className="metric-value">{formatMoney(totalValue)}</div>
            <div className="metric-note">Across {holdings.length} mutual funds</div>
          </div>
          <div className="panel span-3">
            <div className="metric-label">CAGR</div>
            <div className="metric-value">{formatPercent(analytics.cagr)}</div>
            <div className="metric-note">From sample NAV series</div>
          </div>
          <div className="panel span-3">
            <div className="metric-label">Sharpe Ratio</div>
            <div className="metric-value">{analytics.sharpeRatio.toFixed(2)}</div>
            <div className="metric-note">Risk-free rate placeholder: 3%</div>
          </div>
          <div className="panel span-3">
            <div className="metric-label">Max Drawdown</div>
            <div className="metric-value">{formatPercent(analytics.maxDrawdown)}</div>
            <div className="metric-note">Worst peak-to-trough decline</div>
          </div>

          <div className="panel span-8">
            <h2 className="section-title">NAV Growth</h2>
            <div className="chart" aria-label="Monthly NAV bar chart">
              {navSeries.map((point) => (
                <div
                  className="bar"
                  key={point.date}
                  style={{ height: `${Math.max(14, (point.nav / maxNav) * 100)}%` }}
                  title={`${point.date}: ${point.nav}`}
                />
              ))}
            </div>
          </div>

          <div className="panel span-4">
            <h2 className="section-title">Allocation</h2>
            <div className="allocation">
              {holdings.map((holding) => (
                <div className="allocation-row" key={holding.symbol}>
                  <div>
                    <strong>{holding.symbol}</strong>
                    <div className="track">
                      <div className="fill" style={{ width: `${holding.allocation * 100}%` }} />
                    </div>
                  </div>
                  <span>{formatPercent(holding.allocation)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel span-12">
            <h2 className="section-title">Recent Transactions</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Fund</th>
                  <th>Type</th>
                  <th>Units</th>
                  <th>NAV</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>{transaction.date}</td>
                    <td>{transaction.symbol}</td>
                    <td>{transaction.type.toUpperCase()}</td>
                    <td>{transaction.units.toFixed(2)}</td>
                    <td>{transaction.nav.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
