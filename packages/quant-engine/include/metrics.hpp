#pragma once

#include <string>
#include <vector>

namespace quantlab {

struct NavPoint {
  std::string date;
  double nav;
};

struct AnalyticsSummary {
  double cagr;
  double annualized_return;
  double annualized_volatility;
  double sharpe_ratio;
  double max_drawdown;
};

std::vector<NavPoint> read_nav_csv(const std::string& path);
AnalyticsSummary calculate_metrics(const std::vector<NavPoint>& series, double risk_free_rate);

}  // namespace quantlab
