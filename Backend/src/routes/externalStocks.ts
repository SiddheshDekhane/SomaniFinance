import { Router, Request, Response } from "express";
import axios from "axios";
import { Config } from "../config";

const router = Router();

const safeParseFloat = (val: any) => {
  const num = parseFloat(val);
  return isNaN(num) ? 0 : num;
};
const safeParseInt = (val: any) => {
  const num = parseInt(val, 10);
  return isNaN(num) ? 0 : num;
};

router.get("/", async (req: Request, res: Response) => {
  const symbolsQuery = req.query.symbols;
  if (!symbolsQuery || typeof symbolsQuery !== "string") {
    return res.status(400).json({
      error: "Provide symbols as comma-separated string, e.g., ?symbols=IBM,AAPL",
    });
  }

  const symbols = symbolsQuery.split(",").map(s => s.toUpperCase().trim());
  if (symbols.length === 0) return res.status(400).json({ error: "No valid symbols" });

  const apiKey = Config.ALPHA_VANTAGE_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "API key not configured" });

  const fetchStock = async (symbol: string) => {
    try {
      const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;
      const response = await axios.get(url);
      const quote = response.data?.["Global Quote"];

      if (!quote || Object.keys(quote).length === 0) return { symbol, error: "No stock data found" };

      return {
        symbol: quote["01. symbol"] || symbol,
        open: safeParseFloat(quote["02. open"]),
        high: safeParseFloat(quote["03. high"]),
        low: safeParseFloat(quote["04. low"]),
        price: safeParseFloat(quote["05. price"]),
        volume: safeParseInt(quote["06. volume"]),
        latestTradingDay: quote["07. latest trading day"] || null,
        previousClose: safeParseFloat(quote["08. previous close"]),
        change: safeParseFloat(quote["09. change"]),
        changePercent: quote["10. change percent"] || "0%",
      };
    } catch (err: any) {
      console.error(`Error fetching ${symbol}:`, err.message || err);
      return { symbol, error: "Failed to fetch data" };
    }
  };

  // Fetch all stocks concurrently
  const results = await Promise.allSettled(symbols.map(fetchStock));
  const formattedResults = results.map(r => (r.status === "fulfilled" ? r.value : { error: "Failed" }));

  res.json(formattedResults);
});

export default router;
