import { Service } from "typedi";
import path from "path";
import { configDotenv } from "dotenv";

// Load .env from project root
configDotenv({ path: path.join(__dirname, "..", ".env") });

@Service()
export class Config {
  // Database
  public static readonly DB_HOST = process.env.DB_HOST || "localhost";
  public static readonly DB_PORT = parseInt(process.env.DB_PORT || "3306", 10);
  public static readonly DB_NAME = process.env.DB_NAME || "";
  public static readonly DB_USER = process.env.DB_USER || "";
  public static readonly DB_PASS = process.env.DB_PASS || "";

  // Auth
  public static readonly JWT_SECRET: string =
    process.env.JWT_SECRET || "default-secret";

  // External APIs
  public static readonly ALPHA_VANTAGE_API_KEY =
    process.env.ALPHA_VANTAGE_API_KEY || "";

  // ✅ Added base URL so externalStocks.ts works without error
  public static readonly ALPHA_VANTAGE_BASE_URL =
    process.env.ALPHA_VANTAGE_BASE_URL || "https://www.alphavantage.co";

  public static readonly MOTILAL_OSWAL_API_KEY =
    process.env.MOTILAL_OSWAL_API_KEY || "";
  public static readonly MOTILAL_OSWAL_API_SECRET =
    process.env.MOTILAL_OSWAL_API_SECRET || "";

  // Server
  public static readonly PORT = parseInt(process.env.PORT || "3000", 10);
  public static readonly NODE_ENV = process.env.NODE_ENV || "development";
  public static readonly CLIENT_URL =
    process.env.CLIENT_URL || "http://localhost:4200";

  // Rate limiting
  public static readonly RATE_LIMIT_WINDOW_MS = parseInt(
    process.env.RATE_LIMIT_WINDOW_MS || "900000",
    10
  );
  public static readonly RATE_LIMIT_MAX_REQUESTS = parseInt(
    process.env.RATE_LIMIT_MAX_REQUESTS || "100",
    10
  );
}
