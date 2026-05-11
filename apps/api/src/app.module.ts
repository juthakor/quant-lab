import { Module } from "@nestjs/common";
import { AnalyticsModule } from "./analytics/analytics.module";
import { PortfoliosModule } from "./portfolios/portfolios.module";

@Module({
  imports: [AnalyticsModule, PortfoliosModule]
})
export class AppModule {}
