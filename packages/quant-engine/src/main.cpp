#include "metrics.hpp"

#include <iomanip>
#include <iostream>
#include <stdexcept>

int main(int argc, char** argv) {
  if (argc != 2) {
    std::cerr << "Usage: quantlab-engine <nav.csv>\n";
    return 1;
  }

  try {
    const auto series = quantlab::read_nav_csv(argv[1]);
    const auto metrics = quantlab::calculate_metrics(series, 0.03);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "{\n";
    std::cout << "  \"cagr\": " << metrics.cagr << ",\n";
    std::cout << "  \"annualizedReturn\": " << metrics.annualized_return << ",\n";
    std::cout << "  \"annualizedVolatility\": " << metrics.annualized_volatility << ",\n";
    std::cout << "  \"sharpeRatio\": " << metrics.sharpe_ratio << ",\n";
    std::cout << "  \"maxDrawdown\": " << metrics.max_drawdown << "\n";
    std::cout << "}\n";
  } catch (const std::exception& error) {
    std::cerr << error.what() << "\n";
    return 1;
  }

  return 0;
}
