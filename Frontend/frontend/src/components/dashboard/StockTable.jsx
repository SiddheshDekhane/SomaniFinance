import React, { useContext } from "react";
import {
  Edit,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Eye,
} from "lucide-react";
import { AnimationContext } from "../../context/AnimationContext";
import { useQuery } from "@tanstack/react-query";
import { getAllStocks } from "../../api/stocks";

const StockTable = () => {
  const { triggerAnimation } = useContext(AnimationContext);

  // List of stocks you want
  const SYMBOLS = ["IBM", "AAPL", "MSFT", "GOOGL"];

  // Fetch all stocks using helper; auto-refresh every 60s
  const { data: stocks = [], isLoading, isError } = useQuery({
    queryKey: ["stocks", SYMBOLS],
    queryFn: () => getAllStocks(SYMBOLS),
    enabled: true,
    staleTime: 60 * 1000,
    refetchInterval: 60 * 1000,
  });

  // Helper: safe number formatting
  const formatNumber = (value) => {
    const num = Number(value);
    return isNaN(num) ? "-" : num.toLocaleString("en-IN");
  };

  return (
    <div className="overflow-hidden space-y-4">
      {/* Header */}
      <div className="p-4 bg-slate-800/50 rounded-xl backdrop-blur-sm">
        <h2 className="text-lg font-semibold text-white">Stocks (Live)</h2>
        <p className="text-sm text-slate-400">
          Auto-fetching: {SYMBOLS.join(", ")}
        </p>
      </div>

      {/* Loading / Error */}
      {isLoading && (
        <div className="flex items-center justify-center h-32 text-slate-400">
          <p>Loading stock data...</p>
        </div>
      )}

      {isError && (
        <div className="flex items-center justify-center h-32 text-red-400">
          <p>Failed to load stock data. Check backend or API key.</p>
        </div>
      )}

      {/* Stock Table */}
      {stocks.length > 0 && !isLoading && !isError && (
        <div className={`stock-table ${triggerAnimation ? "animate" : ""}`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  {[
                    "Sr.No",
                    "Symbol",
                    "Price",
                    "Change",
                    "Change Percent",
                    "Trading Day",
                    "Actions",
                  ].map((header, index) => (
                    <th
                      key={index}
                      className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider p-4 bg-slate-800/50 backdrop-blur-sm first:rounded-tl-xl last:rounded-tr-xl"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {stocks.map((stock, index) => {
                  const change = parseFloat(stock.change);
                  const isPositiveGain = !isNaN(change) && change >= 0;

                  return (
                    <tr
                      key={stock.symbol || index}
                      className="group hover:bg-slate-700/20 transition-all duration-200 backdrop-blur-sm"
                    >
                      {/* Sr.No */}
                      <td className="p-4">
                        <span className="text-sm font-medium text-slate-300">
                          {index + 1}
                        </span>
                      </td>

                      {/* Symbol */}
                      <td className="p-4">
                        <span className="text-sm font-semibold text-white">
                          {stock.symbol || "-"}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-white">
                            {isNaN(Number(stock.price))
                              ? "-"
                              : `₹${formatNumber(stock.price)}`}
                          </span>
                          {!isNaN(change) &&
                            (isPositiveGain ? (
                              <TrendingUp className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-400" />
                            ))}
                        </div>
                      </td>

                      {/* Change */}
                      <td className="p-4">
                        <span
                          className={`text-sm font-medium ${
                            isNaN(change)
                              ? "text-slate-400"
                              : isPositiveGain
                              ? "text-emerald-400"
                              : "text-red-400"
                          }`}
                        >
                          {isNaN(change) ? "-" : stock.change}
                        </span>
                      </td>

                      {/* Change Percent */}
                      <td className="p-4">
                        <span
                          className={`text-sm font-medium ${
                            stock.changePercent?.startsWith("-")
                              ? "text-red-400"
                              : "text-emerald-400"
                          }`}
                        >
                          {stock.changePercent || "-"}
                        </span>
                      </td>

                      {/* Trading Day */}
                      <td className="p-4">
                        <span className="text-xs text-slate-400">
                          {stock.latestTradingDay || "-"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all duration-200 group/btn">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all duration-200">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-slate-300 hover:bg-slate-500/10 rounded-lg transition-all duration-200">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* If no data but not loading */}
      {!isLoading && !isError && stocks.length === 0 && (
        <div className="flex items-center justify-center h-32 text-slate-400">
          <p>No stock data available.</p>
        </div>
      )}
    </div>
  );
};

export default StockTable;
