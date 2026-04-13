import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout/Layout";
import {
  Search,
  Eye,
  CheckCircle,
  Clock,
  MapPin,
} from "lucide-react";
import { reports } from "../data/mockData";

export default function DaftarLaporan() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterDistrict, setFilterDistrict] = useState("all");

  // Get unique districts from reports
  const districts = [...new Set(reports.map((r) => r.district))];

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.school.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority =
      filterPriority === "all" || report.priority === filterPriority;
    const matchesDistrict =
      filterDistrict === "all" || report.district === filterDistrict;
    return matchesSearch && matchesPriority && matchesDistrict;
  });

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-500/30 text-red-200">
            {t("daftarLaporan.badgeHigh")}
          </span>
        );
      case "medium":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/30 text-yellow-200">
            {t("daftarLaporan.badgeMedium")}
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-500/30 text-green-200">
            {t("daftarLaporan.badgeLow")}
          </span>
        );
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className="flex items-center gap-1 text-yellow-400">
            <Clock size={12} /> {t("daftarLaporan.pending")}
          </span>
        );
      case "processed":
        return (
          <span className="flex items-center gap-1 text-blue-400">
            <Eye size={12} /> {t("daftarLaporan.diproses")}
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 text-green-400">
            <CheckCircle size={12} /> {t("daftarLaporan.selesai")}
          </span>
        );
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Layout userRole="admin">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">
          {t("daftarLaporan.title")}
        </h1>
        <p className="text-white/70 mt-1">
          {t("daftarLaporan.subtitle")}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder={t("daftarLaporan.searchPlaceholder")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none"
        >
          <option value="all" className="text-gray-800">
            {t("daftarLaporan.semuaPrioritas")}
          </option>
          <option value="high" className="text-gray-800">
            {t("daftarLaporan.prioritasTinggi")}
          </option>
          <option value="medium" className="text-gray-800">
            {t("daftarLaporan.prioritasSedang")}
          </option>
          <option value="low" className="text-gray-800">
            {t("daftarLaporan.prioritasRendah")}
          </option>
        </select>
        <select
          value={filterDistrict}
          onChange={(e) => setFilterDistrict(e.target.value)}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none"
        >
          <option value="all" className="text-gray-800">
            {t("daftarLaporan.semuaKecamatan")}
          </option>
          {districts.map((district) => (
            <option key={district} value={district} className="text-gray-800">
              {district}
            </option>
          ))}
        </select>
      </div>

      {/* Reports Table */}
      <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.sekolah")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.kecamatan")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.jenis")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.deskripsi")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.prioritas")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.status")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.waktu")}
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  {t("daftarLaporan.aksi")}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-white/10 hover:bg-white/5"
                >
                  <td className="py-3 text-sm font-medium text-white">
                    {report.school}
                  </td>
                  <td className="py-3 text-sm text-white/70">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {report.district}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-white/70">
                    {report.type.replace("_", " ")}
                  </td>
                  <td className="py-3 text-sm text-white/70 max-w-xs truncate">
                    {report.description}
                  </td>
                  <td className="py-3">{getPriorityBadge(report.priority)}</td>
                  <td className="py-3">{getStatusBadge(report.status)}</td>
                  <td className="py-3 text-xs text-white/50">
                    {formatDate(report.createdAt)}
                  </td>
                  <td className="py-3">
                    <button className="text-green-300 text-sm hover:text-white transition">
                      {t("daftarLaporan.detail")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
