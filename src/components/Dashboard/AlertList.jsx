import React from "react";
import { AlertTriangle, Bell, Info } from "lucide-react";

export default function AlertList({ alerts }) {
  const getAlertStyle = (type) => {
    switch (type) {
      case "danger":
        return "bg-gradient-to-r from-red-500 to-pink-500 text-white border-red-400";
      case "warning":
        return "bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-yellow-400";
      default:
        return "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-400";
    }
  };

  return (
    <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
      <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
        <Bell size={18} className="text-yellow-400" />
        Alert & Notifikasi
        <span className="ml-auto text-xs bg-red-500 text-white px-2 py-1 rounded-full animate-pulse">
          {alerts.length} baru
        </span>
      </h3>
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-3 rounded-lg border ${getAlertStyle(alert.type)} shadow-lg`}
          >
            <div className="flex items-start gap-3">
              {alert.type === "danger" && <AlertTriangle size={18} />}
              {alert.type === "warning" && <Bell size={18} />}
              {alert.type === "info" && <Info size={18} />}
              <div className="flex-1">
                <p className="text-sm font-medium">{alert.message}</p>
                <p className="text-xs opacity-80 mt-1">⏱️ {alert.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
