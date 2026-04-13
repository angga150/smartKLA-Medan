import React from "react";
import Layout from "../components/Layout/Layout";
import StatsCard from "../components/Dashboard/StatsCard";
import ChartTren from "../components/Dashboard/ChartTren";
import AlertList from "../components/Dashboard/AlertList";
import {
  Building2,
  TrendingUp,
  AlertCircle,
  Users,
  School,
  Heart,
  Shield,
} from "lucide-react";
import { monthlyTrends, alerts } from "../data/mockData";

export default function DashboardKota() {
  // Mock data untuk dashboard kota
  const kotaData = {
    name: "Kota Bandung",
    level: "Pratama",
    score: 45,
    target: 75,
    totalLaporan: 67,
    laporanBaru: 12,
    indikatorBaik: 8,
    indikatorBuruk: 16,
  };

  const indikatorRingkasan = [
    { name: "Hak Sipil & Kebebasan", value: 62, target: 80, color: "yellow" },
    { name: "Lingkungan Keluarga", value: 58, target: 75, color: "red" },
    { name: "Kesehatan & Gizi", value: 65, target: 85, color: "yellow" },
    { name: "Pendidikan", value: 55, target: 80, color: "red" },
    { name: "Perlindungan Khusus", value: 48, target: 75, color: "red" },
  ];

  const laporanTerbaru = [
    {
      id: 1,
      school: "SD Negeri 1",
      type: "Bullying",
      status: "high",
      time: "2 jam lalu",
    },
    {
      id: 2,
      school: "SMP 5",
      type: "Kekerasan Fisik",
      status: "high",
      time: "5 jam lalu",
    },
    {
      id: 3,
      school: "SDN 3",
      type: "Verbal",
      status: "medium",
      time: "1 hari lalu",
    },
  ];

  return (
    <Layout userRole="kota">
      {/* Header Kota */}
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              🏙️ {kotaData.name}
            </h1>
            <p className="text-gray-500 mt-1">
              Dashboard Monitoring Kota Layak Anak
            </p>
          </div>
          <div
            className={`px-4 py-2 rounded-lg text-white font-semibold
            ${kotaData.score < 60 ? "bg-red-500" : kotaData.score < 80 ? "bg-yellow-500" : "bg-green-500"}`}
          >
            Level: {kotaData.level}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatsCard
          title="Skor KLA"
          value={kotaData.score}
          subtitle={`Target ${kotaData.target}`}
          icon={TrendingUp}
          color="primary"
        />
        <StatsCard
          title="Total Laporan"
          value={kotaData.totalLaporan}
          subtitle={`${kotaData.laporanBaru} baru`}
          icon={AlertCircle}
          color="red"
        />
        <StatsCard
          title="Indikator Baik"
          value={kotaData.indikatorBaik}
          subtitle="dari 24 indikator"
          icon={Heart}
          color="green"
        />
        <StatsCard
          title="Indikator Darurat"
          value={kotaData.indikatorBuruk}
          subtitle="perlu intervensi"
          icon={Shield}
          color="yellow"
        />
      </div>

      {/* Indikator Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">
            📊 Ringkasan Indikator KLA
          </h3>
          <div className="space-y-4">
            {indikatorRingkasan.map((ind, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{ind.name}</span>
                  <span className="text-gray-500">
                    {ind.value} / {ind.target}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      ind.color === "green"
                        ? "bg-green-500"
                        : ind.color === "yellow"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${(ind.value / ind.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ChartTren data={monthlyTrends} />
      </div>

      {/* Recent Reports & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">
            📋 Laporan Terbaru
          </h3>
          <div className="space-y-3">
            {laporanTerbaru.map((laporan) => (
              <div
                key={laporan.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800 text-sm">
                    {laporan.school}
                  </p>
                  <p className="text-xs text-gray-500">{laporan.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      laporan.status === "high"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {laporan.status === "high" ? "🚨 Darurat" : "🟠 Perhatian"}
                  </span>
                  <span className="text-xs text-gray-400">{laporan.time}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 text-primary-600 text-sm hover:underline w-full text-center">
            Lihat semua laporan →
          </button>
        </div>

        <AlertList alerts={alerts.slice(0, 3)} />
      </div>

      {/* Action Buttons */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <button className="bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition">
          📝 Input Data Capaian
        </button>
        <button className="border border-primary-600 text-primary-600 py-3 rounded-lg font-semibold hover:bg-primary-50 transition">
          📊 Export Laporan
        </button>
      </div>
    </Layout>
  );
}
