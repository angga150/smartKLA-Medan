import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout/Layout";
import StatsCard from "../components/Dashboard/StatsCard";
import ChartTren from "../components/Dashboard/ChartTren";
import AlertList from "../components/Dashboard/AlertList";
import {
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  School as SchoolIcon,
} from "lucide-react";

export default function DashboardSekolah() {
  const { t } = useTranslation();

  // Mock data - will be replaced with API calls
  const [schoolData, setSchoolData] = useState({
    name: "SD Negeri 060925 Medan Belawan",
    npsn: "10234567",
    kla_score: 55,
    status: "danger",
    total_students: 350,
    principal_name: "Budi Santoso, S.Pd",
  });

  const [reportStats, setReportStats] = useState({
    total: 12,
    pending: 5,
    processed: 4,
    completed: 3,
  });

  const [recentReports, setRecentReports] = useState([
    {
      id: 1,
      type: "bullying",
      description: "Perundungan di kelas 5",
      priority: "high",
      status: "pending",
      created_at: "2025-01-15",
    },
    {
      id: 2,
      type: "kekerasan_fisik",
      description: "Pemukulan di kantin",
      priority: "high",
      status: "pending",
      created_at: "2025-01-14",
    },
    {
      id: 3,
      type: "fasilitas",
      description: "Pagar sekolah roboh",
      priority: "low",
      status: "completed",
      created_at: "2025-01-10",
    },
  ]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "danger":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-500/30 text-red-200">
            Darurat
          </span>
        );
      case "warning":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/30 text-yellow-200">
            Perhatian
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-500/30 text-green-200">
            Baik
          </span>
        );
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-500/30 text-red-200">
            Tinggi
          </span>
        );
      case "medium":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/30 text-yellow-200">
            Sedang
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-blue-500/30 text-blue-200">
            Rendah
          </span>
        );
    }
  };

  return (
    <Layout userRole="sekolah">
      {/* School Header */}
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-white">
              🏫 {schoolData.name}
            </h1>
            <p className="text-white/70 mt-1">
              NPSN: {schoolData.npsn} | Kepala Sekolah:{" "}
              {schoolData.principal_name}
            </p>
          </div>
          <div className="text-right">
            <div
              className={`px-4 py-2 rounded-lg text-white font-semibold
              ${schoolData.status === "danger" ? "bg-red-500" : schoolData.status === "warning" ? "bg-yellow-500" : "bg-green-500"}`}
            >
              Skor KLA: {schoolData.kla_score}
            </div>
            <p className="text-white/60 text-sm mt-1">
              Total Siswa: {schoolData.total_students}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <StatsCard
          title={t("dashboardSekolah.totalLaporan")}
          value={reportStats.total}
          icon={AlertCircle}
          color="red"
        />
        <StatsCard
          title={t("dashboardSekolah.menunggu")}
          value={reportStats.pending}
          icon={Clock}
          color="yellow"
        />
        <StatsCard
          title={t("dashboardSekolah.diproses")}
          value={reportStats.processed}
          icon={Eye}
          color="blue"
        />
        <StatsCard
          title={t("dashboardSekolah.selesai")}
          value={reportStats.completed}
          icon={CheckCircle}
          color="green"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="card bg-gradient-to-r from-green-600 to-teal-600">
          <h3 className="font-semibold text-white mb-2">
            📝 Buat Laporan Baru
          </h3>
          <p className="text-white/80 text-sm mb-4">
            Laporkan kejadian atau masalah di sekolah Anda
          </p>
          <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            + Buat Laporan
          </button>
        </div>

        <div className="card bg-gradient-to-r from-purple-600 to-pink-600">
          <h3 className="font-semibold text-white mb-2">🤖 Rekomendasi AI</h3>
          <p className="text-white/80 text-sm mb-4">
            Dapatkan rekomendasi untuk meningkatkan skor KLA
          </p>
          <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Lihat Rekomendasi
          </button>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
        <h3 className="font-semibold text-white mb-4">📋 Laporan Terbaru</h3>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <div
              key={report.id}
              className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
            >
              <div>
                <p className="font-medium text-white text-sm">
                  {report.type.replace("_", " ")}
                </p>
                <p className="text-xs text-white/50">{report.description}</p>
                <p className="text-xs text-white/30 mt-1">
                  {report.created_at}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {getPriorityBadge(report.priority)}
                <span
                  className={`text-xs px-2 py-1 rounded-full
                  ${
                    report.status === "pending"
                      ? "bg-yellow-500/30 text-yellow-200"
                      : report.status === "processed"
                        ? "bg-blue-500/30 text-blue-200"
                        : "bg-green-500/30 text-green-200"
                  }`}
                >
                  {report.status}
                </span>
                <button className="text-green-300 text-sm hover:text-white transition">
                  Detail
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-4 text-green-300 text-sm hover:text-white transition w-full text-center">
          Lihat Semua Laporan →
        </button>
      </div>
    </Layout>
  );
}
