import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ChartTren({ data }) {
  // Transform data untuk recharts
  const chartData = data.labels.map((label, idx) => ({
    month: label,
    Bullying: data.datasets[0].data[idx],
    "Kekerasan Fisik": data.datasets[1].data[idx],
    "Kekerasan Verbal": data.datasets[2].data[idx],
  }));

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-800 mb-4">
        📈 Tren Kasus 6 Bulan Terakhir
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="Bullying"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="Kekerasan Fisik"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="Kekerasan Verbal"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
