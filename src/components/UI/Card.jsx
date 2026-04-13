import React from "react";

export default function Card({ children, className = "", title, icon }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
    >
      {title && (
        <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
          {icon && <span className="text-gray-400">{icon}</span>}
          <h3 className="font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
