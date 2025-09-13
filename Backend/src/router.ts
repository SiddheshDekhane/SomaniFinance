import portfolioRouter from "./routes/PortfolioRoutes";
import transactionRouter from "./routes/TransactionRoutes";
import { userRouter } from "./routes/UserRoutes";
import externalStocksRouter from "./routes/externalStocks"; // ✅ import new route

export const AllRoutes = [
  {
    path: "/user",
    handler: userRouter,
  },
  {
    path: "/portfolio",
    handler: portfolioRouter,
  },
  {
    path: "/transactions",
    handler: transactionRouter,
  },
  {
    path: "/stocks", // ✅ new route
    handler: externalStocksRouter,
  },
];
