import React from "react";

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  trend,
  trendValue,
}) {
  const colorClasses = {
    primary: "stat-primary",
    green: "stat-success",
    red: "stat-danger",
    yellow: "stat-warning",
    blue: "stat-info",
  };

  return (
    <div
      className={`${colorClasses[color]} rounded-xl p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm mb-1">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {subtitle && <p className="text-white/60 text-xs mt-1">{subtitle}</p>}
          {trend && (
            <div
              className={`flex items-center gap-1 mt-2 text-xs ${trend === "up" ? "text-green-300" : "text-red-300"}`}
            >
              <span>{trend === "up" ? "↑" : "↓"}</span>
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  );
}
