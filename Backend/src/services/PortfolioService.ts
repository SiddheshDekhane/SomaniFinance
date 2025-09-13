import { QueryTypes } from "sequelize";
import { sequelize } from "../loaders/db";
import { Service } from "typedi";

@Service()
export class PortfolioService {
  async getStockHoldings(userId: string): Promise<[boolean, any]> {
    const stockHoldings: any = await sequelize.query(
      `SELECT
        sm.symbol,
        sm.name,
        sm.last_price as current_price,
        SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.quantity ELSE -t.quantity END) as total_quantity,
        AVG(CASE WHEN t.transaction_type = 'BUY' THEN t.price_per_unit END) as avg_price,
        SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.total_amount ELSE -t.total_amount END) as total_investment,
        DATEDIFF(CURDATE(), MIN(t.transaction_date)) as holding_days,
        (SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.quantity ELSE -t.quantity END) * sm.last_price) as current_value
      FROM transactions t
      JOIN securities_master sm ON t.security_id = sm.id
      WHERE t.user_id = ? AND sm.security_type = 'STOCK'
      GROUP BY sm.id, sm.symbol, sm.name, sm.last_price
      HAVING total_quantity > 0
      ORDER BY current_value DESC`,
      {
        replacements: [userId],
        type: QueryTypes.SELECT,
      }
    );

    const enrichedHoldings = stockHoldings.map((holding: any) => ({
      ...holding,
      gain_loss: holding.current_value - holding.total_investment,
      gain_loss_percent: (
        ((holding.current_value - holding.total_investment) /
          holding.total_investment) *
        100
      ).toFixed(2),
    }));

    return [true, enrichedHoldings];
  }

  async getMutualFundHoldings(userId: string): Promise<[boolean, any]> {
    const mfHoldings: any = await sequelize.query(
      `SELECT
            sm.symbol,
            sm.name,
            sm.last_price as current_nav,
            SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.quantity ELSE -t.quantity END) as total_units,
            AVG(CASE WHEN t.transaction_type = 'BUY' THEN t.price_per_unit END) as avg_nav,
            SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.total_amount ELSE -t.total_amount END) as total_investment,
            DATEDIFF(CURDATE(), MIN(t.transaction_date)) as holding_days,
            (SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.quantity ELSE -t.quantity END) * sm.last_price) as current_value
        FROM transactions t
        JOIN securities_master sm ON t.security_id = sm.id
        WHERE t.user_id = ? AND sm.security_type = 'MF'
        GROUP BY sm.id, sm.symbol, sm.name, sm.last_price
        HAVING total_units > 0
        ORDER BY current_value DESC`,
      {
        replacements: [userId],
        type: QueryTypes.SELECT,
      }
    );

    const enrichedHoldings = mfHoldings.map((holding: any) => ({
      ...holding,
      gain_loss: holding.current_value - holding.total_investment,
      gain_loss_percent: (
        ((holding.current_value - holding.total_investment) /
          holding.total_investment) *
        100
      ).toFixed(2),
    }));

    return [true, enrichedHoldings];
  }

  async getSummary(userId: string) {
    const summary = (await sequelize.query(
      `SELECT
        SUM(CASE WHEN t.transaction_type = 'BUY' THEN t.total_amount ELSE -t.total_amount END) as total_investment,
        SUM((CASE WHEN t.transaction_type = 'BUY' THEN t.quantity ELSE -t.quantity END) * sm.last_price) as current_value
      FROM transactions t
      JOIN securities_master sm ON t.security_id = sm.id
      WHERE t.user_id = ?`,
      {
        replacements: [userId],
        type: QueryTypes.SELECT,
      }
    )) as { total_investment: number; current_value: number }[];

    const result = summary[0];
    const totalGainLoss = result.current_value - result.total_investment;
    const gainLossPercent = (
      (totalGainLoss / result.total_investment) *
      100
    ).toFixed(2);

    return [
      true,
      {
        total_investment: result.total_investment || 0,
        current_value: result.current_value || 0,
        total_gain_loss: totalGainLoss || 0,
        gain_loss_percent: gainLossPercent || 0,
      },
    ];
  }
}
