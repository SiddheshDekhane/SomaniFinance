import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";
import { portfolioService } from "../services/portfolio";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // App UI state
  const [activeTab, setActiveTab] = useState("stocks");

  // Data state
  const [summary, setSummary] = useState(null);
  const [stocks, setStocks] = useState([]);
  const [mutualFunds, setMutualFunds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Auth state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // Load auth state from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("somani_finance_token");
    const storedUser = localStorage.getItem("sf_user");
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
      fetchPortfolioData(); // Load initial data if authenticated
    }
  }, []);

  // Authentication methods
  const login = async (credentials) => {
    setAuthLoading(true);
    setError(null);
    try {
      const response = await api.post("/auth/login", credentials);
      const { user: userData, token } = response.data;

      localStorage.setItem("somani_finance_token", token);
      localStorage.setItem("sf_user", JSON.stringify(userData));

      setUser(userData);
      setIsAuthenticated(true);

      // Load initial data after successful login
      await fetchPortfolioData();

      return { success: true, user: userData };
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      return {
        success: false,
        error: err.response?.data?.message || "Login failed",
      };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("somani_finance_token");
    localStorage.removeItem("sf_user");
    setUser(null);
    setIsAuthenticated(false);
    setSummary(null);
    setStocks([]);
    setMutualFunds([]);
  };

  // Data fetching methods
  const fetchPortfolioData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [summaryData, stocksData, mutualFundsData] = await Promise.all([
        portfolioService.getPortfolioSummary(),
        portfolioService.getStockHoldings(),
        portfolioService.getMutualFundHoldings(),
      ]);

      setSummary(summaryData);
      setStocks(stocksData);
      setMutualFunds(mutualFundsData);
    } catch (err) {
      setError(err.message || "Failed to fetch portfolio data");
      if (err.response?.status === 401) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  // Transaction methods
  const addTransaction = async (transaction) => {
    setLoading(true);
    setError(null);
    try {
      const result = await portfolioService.addTransaction(transaction);
      await fetchPortfolioData(); // Refresh data after adding transaction
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || "Failed to add transaction");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateTransaction = async (id, transaction) => {
    setLoading(true);
    setError(null);
    try {
      const result = await portfolioService.updateTransaction(id, transaction);
      await fetchPortfolioData(); // Refresh data after updating
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || "Failed to update transaction");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteTransaction = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await portfolioService.deleteTransaction(id);
      await fetchPortfolioData(); // Refresh data after deletion
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to delete transaction");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Portfolio methods
  const syncPortfolio = async () => {
    setLoading(true);
    setError(null);
    try {
      await portfolioService.syncMotilalOswal();
      await fetchPortfolioData(); // Refresh data after sync
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to sync portfolio");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const uploadPortfolioCSV = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      await portfolioService.uploadPortfolioCSV(formData);
      await fetchPortfolioData(); // Refresh data after upload
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to upload CSV");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    // App UI state
    activeTab,
    setActiveTab,

    // Auth state and methods
    user,
    isAuthenticated,
    authLoading,
    login,
    logout,

    // Data state
    summary,
    stocks,
    mutualFunds,
    loading,
    error,

    // Portfolio Methods
    fetchPortfolioData,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    syncPortfolio,
    uploadPortfolioCSV,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};

// Keep the old export name for compatibility with main.jsx
export const GlobalContextProvider = AppProvider;

export default AppContext;
