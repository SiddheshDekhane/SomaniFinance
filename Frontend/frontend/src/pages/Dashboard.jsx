import React, { useState, useContext } from "react";
import { useApp } from "../context/AppContext";
import { Download, Plus, Search, Filter } from "lucide-react";
import SummaryCards from "../components/dashboard/SummaryCards";
import StockTable from "../components/dashboard/StockTable";
import Layout from "../components/layout/Layout";
import { Link } from "react-router-dom";
import { AnimationContext } from "../context/AnimationContext";

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { animateAll, triggerAnimation } = useContext(AnimationContext);
  const { summary, stocks } = useApp();

  const handleRefresh = () => {
    animateAll();
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto space-y-8 p-6">
          {/* Header Section */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Portfolio Dashboard</h1>
              <p className="text-slate-400">Manage and track your investments</p>
            </div>
            <div className="flex items-center space-x-4">
     
            </div>
          </div>

          {/* Summary Cards */}
          <SummaryCards isRefreshing={isRefreshing} />

          {/* Action Buttons */}
          <div className={`flex justify-between items-center action-buttons ${triggerAnimation ? "animate" : ""}`}>
            <Link to="/addstocks" className="btn">
              <button className="inline-flex items-center px-6 py-3 rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none transition-all duration-200 text-base font-medium shadow-lg hover:shadow-blue-500/25">
                <Plus className="h-5 w-5 mr-2" />
                Add Stock
              </button>
            </Link>

            <button className="btn inline-flex items-center px-6 py-3 border border-slate-700 rounded-xl text-slate-300 bg-slate-800/50 hover:bg-slate-700 hover:text-white focus:outline-none transition-all duration-200 backdrop-blur-sm">
              <Download className="h-5 w-5 mr-2" />
              Export Data
            </button>
          </div>

          {/* Stock Table */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
            <StockTable
              stocks={stocks.filter(
                (stock) =>
                  stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
              )}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;