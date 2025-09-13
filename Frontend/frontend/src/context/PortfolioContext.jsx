// PortfolioContext.jsx - thin wrapper over AppContext
import { useApp } from "./AppContext";

export const usePortfolio = () => {
  const ctx = useApp();
  return {
    summary: ctx.summary,
    stocks: ctx.stocks,
    mutualFunds: ctx.mutualFunds,
    loading: false,
    error: null,
    addTransaction: ctx.addTransaction,
    refreshData: ctx.refreshData,
  };
};

export const PortfolioProvider = ({ children }) => children;

export default null;
