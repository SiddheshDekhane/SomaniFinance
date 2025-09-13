import cron from "node-cron";
import axios from "axios";
import SecurityMaster from "../models/SecurityMaster";
import { Config } from "../config";

// Start all scheduled jobs
function startScheduledJobs(): void {
  // Update stock prices every hour during market hours (9 AM to 4 PM IST, Mon-Fri)
  // cron.schedule("0 9-16 * * 1-5", async () => {
  //   console.log("Starting stock price update job...");
  //   await updateStockPrices();
  // });

  cron.schedule("10 0 * * *", async () => {
    console.log("Starting stock price update job...");
    await updateStockPrices();
  });

  // Update mutual fund NAVs daily at 11 PM IST
  cron.schedule("0 23 * * *", async () => {
    console.log("Starting mutual fund NAV update job...");
    await updateMutualFundNAVs();
  });
}

// Update stock prices function
async function updateStockPrices(): Promise<void> {
  try {
    const stocks = await SecurityMaster.findAll({
      where: { security_type: "STOCK" },
    });

    for (const stock of stocks) {
      try {
        const response = await axios.get("https://www.alphavantage.co/query", {
          params: {
            function: "GLOBAL_QUOTE",
            symbol: `${stock.dataValues.symbol}`,
            apikey: Config.ALPHA_VANTAGE_API_KEY,
          },
        });
        const price = response.data["Global Quote"]["05. price"];
        if (price) {
          await stock.update({
            last_price: parseFloat(price),
            last_updated: new Date(),
          });
          console.log(`Updated price for ${stock.dataValues.symbol}: ${price}`);
        }
      } catch (error) {
        console.error(
          `Error updating price for ${stock.dataValues.symbol}:`,
          (error as Error).message
        );
      }
    }
  } catch (error) {
    console.error("Error in stock price update job:", error);
  }
}

async function updateMutualFundNAVs(): Promise<void> {
  try {
    const mutualFunds = await SecurityMaster.findAll({
      where: { security_type: "MF" },
    });
    // You can implement AMFI data fetching or use a third-party API
    // This is a placeholder implementation
    for (const mf of mutualFunds) {
      try {
        // Implement actual NAV fetching logic here
        console.log(`Would update NAV for ${mf.symbol}`);
      } catch (error) {
        console.error(
          `Error updating NAV for ${mf.symbol}:`,
          (error as Error).message
        );
      }
    }
  } catch (error) {
    console.error("Error in mutual fund NAV update job:", error);
  }
}

export { startScheduledJobs };
