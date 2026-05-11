import { Module } from "@nestjs/common";
import { PortfoliosController } from "./portfolios.controller";

@Module({
  controllers: [PortfoliosController]
})
export class PortfoliosModule {}
