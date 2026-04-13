import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import StatsCard from "../components/Dashboard/StatsCard";
import {
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Send,
  Shield,
} from "lucide-react";

export default function DashboardAnak() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [myReports] = useState([
    { id: 1, type: "bullying", status: "pending", created_at: "2025-01-15" },
    {
      id: 2,
      type: "lingkungan",
      status: "completed",
      created_at: "2025-01-10",
    },
  ]);

  const stats = {
    total: myReports.length,
    pending: myReports.filter((r) => r.status === "pending").length,
    completed: myReports.filter((r) => r.status === "completed").length,
  };

  const getTypeIcon = (type) => {
    const icons = {
      bullying: "😢",
      kekerasan_fisik: "👊",
      kekerasan_verbal: "😠",
      pelecehan: "🚫",
      lingkungan: "🏚️",
      fasilitas: "🔧",
    };
    return icons[type] || "📝";
  };

  return (
    <Layout userRole="anak">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">👋 Halo, Pelindung!</h1>
        <p className="text-white/70 mt-1">{t("dashboardAnak.subtitle")}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatsCard
          title={t("dashboardAnak.totalLaporan")}
          value={stats.total}
          icon={FileText}
          color="primary"
        />
        <StatsCard
          title={t("dashboardAnak.diproses")}
          value={stats.pending}
          icon={Clock}
          color="yellow"
        />
        <StatsCard
          title={t("dashboardAnak.selesai")}
          value={stats.completed}
          icon={CheckCircle}
          color="green"
        />
      </div>

      {/* Emergency Button */}
      <div className="card bg-gradient-to-r from-red-600 to-red-700 mb-6 text-center">
        <Shield className="w-12 h-12 text-white mx-auto mb-3" />
        <h3 className="text-xl font-bold text-white mb-2">🚨 Darurat!</h3>
        <p className="text-white/80 text-sm mb-4">
          Jika Anda dalam bahaya atau membutuhkan bantuan segera
        </p>
        <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
          Hubungi Hotline: 1500-XXX
        </button>
      </div>

      {/* Quick Action */}
      <div className="card bg-gradient-to-r from-green-600 to-teal-600 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-white">📝 Buat Laporan Baru</h3>
            <p className="text-white/80 text-sm">
              Laporkan kejadian yang Anda alami atau saksikan
            </p>
          </div>
          <button
            onClick={() => navigate("/laporan-anak")}
            className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-100 transition"
          >
            <Send size={16} /> Buat Laporan
          </button>
        </div>
      </div>

      {/* My Reports */}
      <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
        <h3 className="font-semibold text-white mb-4">📋 Laporanku</h3>
        {myReports.length === 0 ? (
          <div className="text-center py-8">
            <AlertTriangle className="w-12 h-12 text-white/30 mx-auto mb-3" />
            <p className="text-white/50">Belum ada laporan</p>
            <button
              onClick={() => navigate("/laporan-anak")}
              className="mt-3 text-green-300 text-sm hover:text-white transition"
            >
              Buat laporan pertama →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {myReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
              >
                <div>
                  <p className="font-medium text-white text-sm">
                    {getTypeIcon(report.type)} {report.type.replace("_", " ")}
                  </p>
                  <p className="text-xs text-white/50">{report.created_at}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full
                    ${
                      report.status === "pending"
                        ? "bg-yellow-500/30 text-yellow-200"
                        : "bg-green-500/30 text-green-200"
                    }`}
                  >
                    {report.status === "pending" ? "Diproses" : "Selesai"}
                  </span>
                  <button className="text-green-300 text-sm hover:text-white transition">
                    Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
        <h4 className="font-semibold text-white mb-2">💡 Tips untukmu</h4>
        <ul className="text-sm text-white/70 space-y-1">
          <li>
            • Jangan ragu untuk melaporkan jika melihat atau mengalami kekerasan
          </li>
          <li>• Kamu bisa melaporkan secara anonim jika merasa tidak nyaman</li>
          <li>• Simpan bukti (foto/video) untuk memperkuat laporanmu</li>
          <li>• Kamu tidak sendirian, kami di sini untuk membantumu!</li>
        </ul>
      </div>
    </Layout>
  );
}
