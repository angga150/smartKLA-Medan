import React from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout/Layout";
import StatsCard from "../components/Dashboard/StatsCard";
import ChartTren from "../components/Dashboard/ChartTren";
import AlertList from "../components/Dashboard/AlertList";
import MapSebaran from "../components/Dashboard/MapSebaran";
import {
  Building2,
  TrendingUp,
  AlertCircle,
  Users,
  School,
} from "lucide-react";
import {
  districts,
  cities,
  monthlyTrends,
  alerts,
  medanStats,
} from "../data/mockData";

export default function DashboardAdmin() {
  const { t } = useTranslation();

  return (
    <Layout userRole="admin">
      {/* Header Khusus Medan */}
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">
              {t("dashboardAdmin.title")}
            </h1>
            <p className="text-white/70 mt-1">
              {t("dashboardAdmin.subtitle")}
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-lg rounded-lg px-4 py-2">
            <span className="text-white font-semibold">
              {t("dashboardAdmin.scoreKLA")}: {medanStats.averageScore}
            </span>
            <span className="text-white/60 text-sm ml-2">
              / {medanStats.targetScore}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards - Data Medan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatsCard
          title={t("dashboardAdmin.totalKecamatan")}
          value={medanStats.totalDistricts}
          subtitle={t("dashboardAdmin.totalKecamatanSubtitle")}
          icon={Building2}
          color="primary"
        />
        <StatsCard
          title={t("dashboardAdmin.totalKasusAktif")}
          value={medanStats.totalCases}
          subtitle={`${medanStats.pendingCases} ${t("dashboardAdmin.belumDiproses")}`}
          icon={AlertCircle}
          color="red"
          trend="up"
          trendValue={t("dashboardAdmin.trendValue")}
        />
        <StatsCard
          title={t("dashboardAdmin.rataSkorKLA")}
          value={medanStats.averageScore}
          subtitle={`${t("dashboardAdmin.target")} ${medanStats.targetScore}`}
          icon={TrendingUp}
          color="blue"
        />
        <StatsCard
          title={t("dashboardAdmin.kecamatanDarurat")}
          value={medanStats.emergencyDistricts}
          subtitle={t("dashboardAdmin.perluIntervensi")}
          icon={Users}
          color="yellow"
        />
      </div>

      {/* Charts & Maps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ChartTren data={monthlyTrends} />
        <MapSebaran cities={cities} />
      </div>

      {/* Alerts & Kecamatan List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <AlertList alerts={alerts} />
        </div>
        <div className="lg:col-span-2">
          <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
            <h3 className="font-semibold text-white mb-4">
              {t("dashboardAdmin.daftarKecamatan")}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.kecamatan")}
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.level")}
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.skor")}
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.status")}
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.kasus")}
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.sekolah")}
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-white/70">
                      {t("dashboardAdmin.aksi")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {districts.map((district) => (
                    <tr
                      key={district.id}
                      className="border-b border-white/10 hover:bg-white/5"
                    >
                      <td className="py-3 text-sm font-medium text-white">
                        {district.name}
                      </td>
                      <td className="py-3 text-sm text-white/70">
                        {district.level}
                      </td>
                      <td className="py-3 text-sm font-semibold text-white">
                        {district.score}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-1 text-xs rounded-full
                          ${
                            district.status === "danger"
                              ? "bg-red-500/30 text-red-200"
                              : district.status === "warning"
                                ? "bg-yellow-500/30 text-yellow-200"
                                : "bg-green-500/30 text-green-200"
                          }`}
                        >
                          {district.status === "danger"
                            ? t("dashboardAdmin.statusDarurat")
                            : district.status === "warning"
                              ? t("dashboardAdmin.statusPerhatian")
                              : t("dashboardAdmin.statusBaik")}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-white/70">
                        {district.cases}
                      </td>
                      <td className="py-3 text-sm text-white/70">
                        {district.schools}
                      </td>
                      <td className="py-3">
                        <button className="text-green-300 text-sm hover:text-white transition">
                          {t("dashboardAdmin.detail")}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
