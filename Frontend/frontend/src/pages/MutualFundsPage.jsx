import React, { useState, useContext } from "react";
import Layout from "../components/layout/Layout";
import MutualFundTable from "../components/dashboard/MutualFundTable";
import SummaryCards from "../components/dashboard/SummaryCards";
import { Download, Plus, Search, Filter, PieChart } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimationContext } from "../context/AnimationContext";

const MutualFundsPage = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { animateAll, triggerAnimation } = useContext(AnimationContext);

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
              <h1 className="text-3xl font-bold text-white mb-2">Mutual Funds Portfolio</h1>
              <p className="text-slate-400">Track your mutual fund investments</p>
            </div>
            <div className="flex items-center space-x-4">

            </div>
          </div>

          {/* Summary Cards */}
          <SummaryCards isRefreshing={isRefreshing} />

          {/* Action Buttons */}
          <div className={`flex justify-between items-center action-buttons ${triggerAnimation ? "animate" : ""}`}>
            <Link to="/addstocks" className="btn">
              <button className="inline-flex items-center px-6 py-3 rounded-xl text-white bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 focus:outline-none transition-all duration-200 text-base font-medium shadow-lg hover:shadow-purple-500/25">
                <Plus className="h-5 w-5 mr-2" />
                Add Fund
              </button>
            </Link>

            <div className="flex items-center space-x-3">
              <button className="btn inline-flex items-center px-6 py-3 border border-slate-700 rounded-xl text-slate-300 bg-slate-800/50 hover:bg-slate-700 hover:text-white focus:outline-none transition-all duration-200 backdrop-blur-sm">
                <PieChart className="h-5 w-5 mr-2" />
                Analytics
              </button>
              
              <button className="btn inline-flex items-center px-6 py-3 border border-slate-700 rounded-xl text-slate-300 bg-slate-800/50 hover:bg-slate-700 hover:text-white focus:outline-none transition-all duration-200 backdrop-blur-sm">
                <Download className="h-5 w-5 mr-2" />
                Export Data
              </button>
            </div>
          </div>

          {/* Mutual Fund Table */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
            <MutualFundTable searchTerm={searchTerm} />
          </div>


        </div>
      </div>
    </Layout>
  );
};

export default MutualFundsPage;