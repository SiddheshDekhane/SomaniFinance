import React, { useState, useEffect, useContext } from "react";
import { AnimationContext } from "../../context/AnimationContext";
import { TrendingUp, TrendingDown, DollarSign, PieChart, ArrowUpRight, ArrowDownRight } from "lucide-react";

const SummaryCards = ({ isRefreshing }) => {
  const { triggerAnimation } = useContext(AnimationContext);

  const [data, setData] = useState([
    {
      title: "Total Invested",
      value: "₹5,00,000",
      subValue: "+12.5% this month",
      type: "currency",
      icon: DollarSign,
      bgGradient: "from-blue-500/20 to-cyan-500/20",
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-400",
      isPositive: true,
    },
    {
      title: "Current Value",
      value: "₹5,50,000",
      subValue: "₹50,000 gain",
      type: "currency",
      icon: TrendingUp,
      bgGradient: "from-emerald-500/20 to-green-500/20",
      iconBg: "bg-emerald-500/20",
      iconColor: "text-emerald-400",
      isPositive: true,
    },
    {
      title: "Overall P&L",
      value: "+10.00%",
      subValue: "₹50,000 profit",
      type: "percentage",
      icon: PieChart,
      bgGradient: "from-purple-500/20 to-pink-500/20",
      iconBg: "bg-purple-500/20",
      iconColor: "text-purple-400",
      isPositive: true,
    },
  ]);

  const [isAnimating, setIsAnimating] = useState(false);

  // Handle page load animation
  useEffect(() => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500);
  }, []);

  // Handle refresh animation
  useEffect(() => {
    if (isRefreshing) {
      setIsAnimating(true);
      setTimeout(() => {
        setData((prevData) =>
          prevData.map((card) => ({
            ...card,
            value: updateRandomValue(card.value),
          }))
        );
        setIsAnimating(false);
      }, 1000);
    }
  }, [isRefreshing]);

  const updateRandomValue = (currentValue) => {
    if (currentValue.includes("₹")) {
      const num = parseInt(currentValue.replace(/[₹,]/g, ""));
      const change = num * (0.95 + Math.random() * 0.1);
      return `₹${Math.round(change).toLocaleString("en-IN")}`;
    }
    return currentValue;
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 summary-cards ${triggerAnimation ? "animate" : ""}`}>
      {data.map((card, index) => {
        const IconComponent = card.icon;
        const TrendIcon = card.isPositive ? ArrowUpRight : ArrowDownRight;

        return (
          <div
            key={index}
            className={`
              group relative bg-gradient-to-br ${card.bgGradient} backdrop-blur-xl 
              border border-slate-700/50 rounded-2xl p-6 
              hover:border-slate-600/50 transition-all duration-300 
              hover:shadow-2xl hover:shadow-slate-900/50
              ${isAnimating ? "animate-pulse" : ""}
            `}
            style={{ 
              transitionDelay: `${index * 100}ms`,
              transform: isAnimating ? 'scale(0.95)' : 'scale(1)',
            }}
          >
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            
            {/* Shimmer Effect */}
            {isAnimating && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer rounded-2xl" />
            )}

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.iconBg} backdrop-blur-sm`}>
                <IconComponent className={`h-6 w-6 ${card.iconColor}`} />
              </div>
              <div className={`p-1 rounded-lg ${card.isPositive ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                <TrendIcon className={`h-4 w-4 ${card.isPositive ? 'text-emerald-400' : 'text-red-400'}`} />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-slate-400 text-sm font-medium mb-2 group-hover:text-slate-300 transition-colors duration-300">
              {card.title}
            </h3>

            {/* Main Value */}
            <p className={`
              text-3xl font-bold text-white mb-2
              transition-all duration-300 transform
              ${isAnimating ? "scale-95 blur-sm" : "scale-100 blur-0"}
              group-hover:scale-105
            `}>
              {card.value}
            </p>

            {/* Sub Value */}
            <p className={`
              text-sm font-medium transition-colors duration-300
              ${card.isPositive ? "text-emerald-400" : "text-red-400"}
              group-hover:text-opacity-80
            `}>
              {card.subValue}
            </p>

            {/* Bottom Glow Effect */}
            <div className={`
              absolute bottom-0 left-0 right-0 h-1 
              bg-gradient-to-r ${card.bgGradient} 
              opacity-0 group-hover:opacity-100 
              transition-opacity duration-300 rounded-b-2xl
            `} />

            {/* Corner Decoration */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-br from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;