#include "metrics.hpp"

#include <cmath>
#include <fstream>
#include <sstream>
#include <stdexcept>

namespace quantlab {

std::vector<NavPoint> read_nav_csv(const std::string& path) {
  std::ifstream file(path);
  if (!file.is_open()) {
    throw std::runtime_error("Unable to open NAV CSV: " + path);
  }

  std::vector<NavPoint> series;
  std::string line;
  bool first_line = true;

  while (std::getline(file, line)) {
    if (line.empty()) {
      continue;
    }

    if (first_line) {
      first_line = false;
      if (line.find("date") != std::string::npos) {
        continue;
      }
    }

    std::stringstream stream(line);
    std::string date;
    std::string nav_text;

    if (!std::getline(stream, date, ',') || !std::getline(stream, nav_text, ',')) {
      throw std::runtime_error("Invalid CSV row: " + line);
    }

    series.push_back({date, std::stod(nav_text)});
  }

  return series;
}

AnalyticsSummary calculate_metrics(const std::vector<NavPoint>& series, double risk_free_rate) {
  if (series.size() < 2) {
    throw std::runtime_error("At least two NAV points are required.");
  }

  std::vector<double> returns;
  returns.reserve(series.size() - 1);

  for (std::size_t i = 1; i < series.size(); ++i) {
    returns.push_back(series[i].nav / series[i - 1].nav - 1.0);
  }

  const double total_return = series.back().nav / series.front().nav - 1.0;
  const double years = static_cast<double>(series.size()) / 12.0;
  const double cagr = std::pow(1.0 + total_return, 1.0 / years) - 1.0;

  double sum = 0.0;
  for (const double value : returns) {
    sum += value;
  }
  const double average_monthly_return = sum / static_cast<double>(returns.size());
  const double annualized_return = std::pow(1.0 + average_monthly_return, 12.0) - 1.0;

  double squared_deviation_sum = 0.0;
  for (const double value : returns) {
    squared_deviation_sum += std::pow(value - average_monthly_return, 2.0);
  }

  const double denominator = returns.size() > 1 ? static_cast<double>(returns.size() - 1) : 1.0;
  const double monthly_volatility = std::sqrt(squared_deviation_sum / denominator);
  const double annualized_volatility = monthly_volatility * std::sqrt(12.0);
  const double sharpe_ratio = (annualized_return - risk_free_rate) / annualized_volatility;

  double peak = series.front().nav;
  double max_drawdown = 0.0;
  for (const auto& point : series) {
    peak = std::max(peak, point.nav);
    max_drawdown = std::min(max_drawdown, point.nav / peak - 1.0);
  }

  return {cagr, annualized_return, annualized_volatility, sharpe_ratio, max_drawdown};
}

}  // namespace quantlab
