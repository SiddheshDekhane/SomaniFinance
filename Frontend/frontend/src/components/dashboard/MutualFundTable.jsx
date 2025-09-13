import React, { useContext, useState } from "react";
import {
  Edit,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Eye,
  Calendar,
  PieChart,
  Trash2,
} from "lucide-react";
import { AnimationContext } from "../../context/AnimationContext";

const MutualFundTable = ({ searchTerm = "" }) => {
  const { triggerAnimation } = useContext(AnimationContext);

  // Sample data for the fund portfolio
  const [funds, setFunds] = useState([
    {
      id: 1,
      purchasedDate: "2025-08-01",
      code: "134555",
      fundName: "HDFC Top 100 Fund - Direct Plan - Growth",
      category: "Large Cap",
      units: 1250.5,
      purchasedNAV: 756.42,
      totalAmount: 945890,
      currentNAV: 780.15,
      currentValue: 975975,
      gainLoss: 30085,
      gainLossPercent: 3.18,
      sip: 15000,
      isPositive: true,
    },
    {
      id: 2,
      purchasedDate: "2025-07-29",
      code: "121934",
      fundName: "ICICI Prudential Bluechip Fund - Direct Growth",
      category: "Large Cap",
      units: 2890.3,
      purchasedNAV: 68.45,
      totalAmount: 197889,
      currentNAV: 75.2,
      currentValue: 217412,
      gainLoss: 19523,
      gainLossPercent: 9.87,
      sip: 5000,
      isPositive: true,
    },
    {
      id: 3,
      purchasedDate: "2025-08-04",
      code: "134363",
      fundName: "SBI Small Cap Fund - Direct Plan - Growth",
      category: "Small Cap",
      units: 1045.2,
      purchasedNAV: 95.67,
      totalAmount: 99992,
      currentNAV: 92.15,
      currentValue: 96317,
      gainLoss: -3675,
      gainLossPercent: -3.68,
      sip: 3000,
      isPositive: false,
    },
    {
      id: 4,
      purchasedDate: "2025-08-03",
      code: "152164",
      fundName: "Axis Midcap Fund - Direct Plan - Growth",
      category: "Mid Cap",
      units: 2205.8,
      purchasedNAV: 45.32,
      totalAmount: 99986,
      currentNAV: 46.22,
      currentValue: 101930,
      gainLoss: 1944,
      gainLossPercent: 1.94,
      sip: 4000,
      isPositive: true,
    },
  ]);

  const getDaysHeld = (purchaseDate) => {
    const purchase = new Date(purchaseDate);
    const today = new Date();
    const diffTime = Math.abs(today - purchase);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleAction = (id) => {
    setFunds(funds.filter((fund) => fund.id !== id));
  };

  const getGainLossColor = (value) => {
    if (value > 0) return "text-emerald-400";
    if (value < 0) return "text-red-400";
    return "text-slate-400";
  };

  const getGainLossBg = (value) => {
    if (value > 0) return "bg-emerald-500/10 border border-emerald-500/20";
    if (value < 0) return "bg-red-500/10 border border-red-500/20";
    return "bg-slate-500/10 border border-slate-500/20";
  };

  const getAgingColor = (days) => {
    if (days > 365)
      return "bg-purple-500/20 text-purple-400 border-purple-500/30";
    if (days > 180) return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
  };

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
      case "large cap":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "mid cap":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "small cap":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  // Filter funds based on search term
  const filteredFunds = funds.filter(
    (fund) =>
      fund.fundName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fund.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fund.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredFunds.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        <div className="text-center">
          <PieChart className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>
            {searchTerm
              ? "No funds found matching your search"
              : "No mutual fund data available"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <div className={`mutual-fund-table ${triggerAnimation ? "animate" : ""}`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                {[
                  { text: "Sr.No", className: "w-16" },
                  { text: "Purchase Date", className: "w-32" },
                  { text: "Code", className: "w-24" },
                  { text: "Fund Name", className: "max-w-md" },
                  { text: "Category", className: "w-28" },
                  { text: "Units", className: "w-24" },
                  { text: "Purchase NAV", className: "w-32" },
                  { text: "Investment", className: "w-32" },
                  { text: "Current NAV", className: "w-32" },
                  { text: "Current Value", className: "w-32" },
                  { text: "Days Held", className: "w-24" },
                  { text: "P&L", className: "w-36" },
                  { text: "SIP Amount", className: "w-32" },
                  { text: "Actions", className: "w-32" },
                ].map(({ text, className }, index) => (
                  <th
                    key={index}
                    className={`text-left text-xs font-semibold text-slate-400 uppercase tracking-wider p-4 bg-slate-800/50 backdrop-blur-sm first:rounded-tl-xl last:rounded-tr-xl ${className}`}
                  >
                    {text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {filteredFunds.map((fund, index) => {
                return (
                  <tr
                    key={fund.id}
                    className="group hover:bg-slate-700/20 transition-all duration-200 backdrop-blur-sm"
                  >
                    {/* Serial Number */}
                    <td className="p-4">
                      <span className="text-sm font-medium text-slate-300">
                        {index + 1}
                      </span>
                    </td>

                    {/* Purchase Date */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        <span className="text-sm text-slate-400">
                          {new Date(fund.purchasedDate)
                            .toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                            .replace(/ /g, "-")}
                        </span>
                      </div>
                    </td>

                    {/* Fund Code */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center border border-slate-600/30">
                          <span className="text-xs font-bold text-purple-400">
                            {fund.code.charAt(0)}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-white">
                          {fund.code}
                        </span>
                      </div>
                    </td>

                    {/* Fund Name */}
                    <td className="p-4 max-w-xs">
                      <div className="truncate">
                        <span
                          className="text-sm text-slate-300 group-hover:text-white transition-colors"
                          title={fund.fundName}
                        >
                          {fund.fundName}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4 w-28">
                      <span
                        className={`text-xs w-24 inline-flex items-center justify-center whitespace-nowrap px-2 py-1 rounded-full border ${getCategoryColor(
                          fund.category
                        )}`}
                      >
                        {fund.category}
                      </span>
                    </td>

                    {/* Units */}
                    <td className="p-4">
                      <span className="text-sm font-medium text-slate-300">
                        {fund.units.toLocaleString("en-IN", {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </td>

                    {/* Purchase NAV */}
                    <td className="p-4">
                      <span className="text-sm text-slate-300">
                        ₹{fund.purchasedNAV.toLocaleString("en-IN")}
                      </span>
                    </td>

                    {/* Total Investment */}
                    <td className="p-4">
                      <span className="text-sm font-medium text-slate-200">
                        ₹{fund.totalAmount.toLocaleString("en-IN")}
                      </span>
                    </td>

                    {/* Current NAV */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-white">
                          ₹{fund.currentNAV.toLocaleString("en-IN")}
                        </span>
                        {fund.isPositive ? (
                          <TrendingUp className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-400" />
                        )}
                      </div>
                    </td>

                    {/* Current Value */}
                    <td className="p-4">
                      <span className="text-sm font-semibold text-white">
                        ₹{fund.currentValue.toLocaleString("en-IN")}
                      </span>
                    </td>

                    {/* Days Held */}
                    <td className="p-4 w-24">
                      <span
                        className={`text-xs w-16 inline-flex items-center justify-center whitespace-nowrap px-2 py-1 rounded-full border ${getAgingColor(
                          getDaysHeld(fund.purchasedDate)
                        )}`}
                      >
                        {getDaysHeld(fund.purchasedDate)}d
                      </span>
                    </td>

                    {/* Gain/Loss */}
                    <td className="">
                      <div
                        className={`inline-flex flex-col items-start px-3 py-2 rounded-lg ${getGainLossBg(
                          fund.gainLoss
                        )}`}
                      >
                        <span
                          className={`text-sm font-medium ${getGainLossColor(
                            fund.gainLoss
                          )}`}
                        >
                       ₹
                          {Math.abs(fund.gainLoss).toLocaleString("en-IN")}
                        </span>
                        <span
                          className={`text-xs ${getGainLossColor(
                            fund.gainLoss
                          )}`}
                        >
                          {fund.gainLoss > 0 ? "+" : ""}
                          {fund.gainLossPercent.toFixed(2)}%
                        </span>
                      </div>
                    </td>

                    {/* SIP Amount */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-blue-500/20 rounded flex items-center justify-center">
                          <span className="text-xs text-blue-400">₹</span>
                        </div>
                        <span className="text-sm text-slate-300 font-medium">
                          {fund.sip.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-slate-400 hover:text-purple-400 hover:bg-purple-500/10 rounded-lg transition-all duration-200">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all duration-200">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleAction(fund.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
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

      {/* Table Footer */}
      <div className="bg-slate-800/30 backdrop-blur-sm border-t border-slate-700/50 px-4 py-3 rounded-b-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-slate-400">
            <span>
              Total Funds:{" "}
              <span className="text-white font-medium">
                {filteredFunds.length}
              </span>
            </span>
            <span>•</span>
            <span>
              Positive P&L:{" "}
              <span className="text-emerald-400 font-medium">
                {filteredFunds.filter((f) => f.gainLoss > 0).length}
              </span>
            </span>
            <span>•</span>
            <span>
              Monthly SIP:{" "}
              <span className="text-purple-400 font-medium">
                ₹
                {filteredFunds
                  .reduce((sum, f) => sum + f.sip, 0)
                  .toLocaleString("en-IN")}
              </span>
            </span>
          </div>
          <div className="text-sm text-slate-400">
            Last updated: <span className="text-white">Just now</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MutualFundTable;
