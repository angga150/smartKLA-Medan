import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../../components/Layout/Layout";
import {
  Download,
  FileSpreadsheet,
  FileText,
  Calendar,
  MapPin,
  Filter,
  Printer,
} from "lucide-react";

export default function ReportExport() {
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState({
    start: "",
    end: "",
  });
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [format, setFormat] = useState("excel");

  const districts = [
    "Medan Belawan",
    "Medan Labuhan",
    "Medan Marelan",
    "Medan Tuntungan",
    "Medan Johor",
    "Medan Amplas",
    "Medan Area",
    "Medan Barat",
    "Medan Baru",
  ];

  const handleExport = () => {
    alert(`Exporting reports in ${format} format...`);
  };

  return (
    <Layout userRole="admin">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">
          📊 {t("reportExport.title")}
        </h1>
        <p className="text-white/70 mt-1">{t("reportExport.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Export Options */}
        <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Filter size={18} /> {t("reportExport.filterOptions")}
          </h2>

          <div className="space-y-4">
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2 flex items-center gap-2">
                <Calendar size={14} /> {t("reportExport.dateRange")}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, start: e.target.value })
                  }
                  className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, end: e.target.value })
                  }
                  className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                />
              </div>
            </div>

            {/* District Filter */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2 flex items-center gap-2">
                <MapPin size={14} /> {t("reportExport.district")}
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="all" className="text-gray-800">
                  Semua Kecamatan
                </option>
                {districts.map((district) => (
                  <option
                    key={district}
                    value={district}
                    className="text-gray-800"
                  >
                    {district}
                  </option>
                ))}
              </select>
            </div>

            {/* Format Selection */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                {t("reportExport.format")}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setFormat("excel")}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition
                    ${
                      format === "excel"
                        ? "border-green-500 bg-green-500/20 text-white"
                        : "border-white/20 text-white/70 hover:bg-white/10"
                    }`}
                >
                  <FileSpreadsheet size={18} /> Excel
                </button>
                <button
                  onClick={() => setFormat("pdf")}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition
                    ${
                      format === "pdf"
                        ? "border-green-500 bg-green-500/20 text-white"
                        : "border-white/20 text-white/70 hover:bg-white/10"
                    }`}
                >
                  <FileText size={18} /> PDF
                </button>
              </div>
            </div>

            <button
              onClick={handleExport}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition mt-4"
            >
              <Download size={18} /> {t("reportExport.exportBtn")}
            </button>
          </div>
        </div>

        {/* Report Preview / Statistics */}
        <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Printer size={18} /> {t("reportExport.preview")}
          </h2>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-white/60 text-sm mb-2">Ringkasan Data</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-white">127</p>
                  <p className="text-xs text-white/50">Total Laporan</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">38</p>
                  <p className="text-xs text-white/50">Pending</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">21</p>
                  <p className="text-xs text-white/50">Kecamatan</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">62.5</p>
                  <p className="text-xs text-white/50">Skor Rata-rata</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-white/60 text-sm mb-2">
                Preview Data (5 laporan terbaru)
              </p>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="text-xs text-white/50 flex justify-between"
                  >
                    <span>Laporan #{i}</span>
                    <span>Medan Belawan</span>
                    <span>15 Jan 2025</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="mt-6 card bg-white/10 backdrop-blur-lg border border-white/20">
        <h2 className="text-lg font-semibold text-white mb-4">
          📅 {t("reportExport.scheduledReports")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-lg p-4">
            <p className="font-medium text-white">Laporan Bulanan</p>
            <p className="text-xs text-white/50">Kirim setiap tanggal 1</p>
            <button className="mt-2 text-green-300 text-sm hover:text-white transition">
              Aktif
            </button>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="font-medium text-white">Laporan Mingguan</p>
            <p className="text-xs text-white/50">Kirim setiap Senin</p>
            <button className="mt-2 text-white/50 text-sm">Nonaktif</button>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="font-medium text-white">Alert Real-time</p>
            <p className="text-xs text-white/50">Kirim saat kasus tinggi</p>
            <button className="mt-2 text-green-300 text-sm hover:text-white transition">
              Aktif
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
