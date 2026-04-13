import React, { useState } from "react";
import Layout from "../components/Layout/Layout";
import { Send, Upload, AlertCircle, CheckCircle } from "lucide-react";
import { reportTypes, schools } from "../data/mockData";

export default function LaporanAnak() {
  const [formData, setFormData] = useState({
    school: "",
    reportType: "",
    description: "",
    isAnonymous: false,
    evidence: null,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.school) newErrors.school = "Sekolah wajib diisi";
    if (!formData.reportType)
      newErrors.reportType = "Jenis kejadian wajib dipilih";
    if (!formData.description || formData.description.length < 10) {
      newErrors.description = "Deskripsi minimal 10 karakter";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        school: "",
        reportType: "",
        description: "",
        isAnonymous: false,
        evidence: null,
      });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <Layout userRole="anak">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Laporan Terkirim!
            </h2>
            <p className="text-white/70">
              Terima kasih telah berani bersuara. Laporanmu akan segera diproses
              oleh Dinas PPA Medan.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-4 text-green-400 hover:text-green-300 transition"
            >
              Buat laporan baru
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout userRole="anak">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">
            📢 Laporan Kejadian di Sekolah - Medan
          </h1>
          <p className="text-white/70 mt-1">
            Laporkan jika kamu melihat atau mengalami kejadian yang tidak aman
            di sekolahmu
          </p>
        </div>

        <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
          <form onSubmit={handleSubmit}>
            {/* Sekolah */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">
                🏫 Asal Sekolah <span className="text-red-400">*</span>
              </label>
              <select
                value={formData.school}
                onChange={(e) =>
                  setFormData({ ...formData, school: e.target.value })
                }
                className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500
                  ${errors.school ? "border-red-500" : "border-white/20"}`}
              >
                <option value="" className="text-gray-800">
                  Pilih Sekolah
                </option>
                {schools.map((school) => (
                  <option key={school} value={school} className="text-gray-800">
                    {school}
                  </option>
                ))}
              </select>
              {errors.school && (
                <p className="text-red-400 text-xs mt-1">{errors.school}</p>
              )}
            </div>

            {/* Jenis Kejadian */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">
                📋 Jenis Kejadian <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {reportTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, reportType: type.value })
                    }
                    className={`p-3 rounded-lg border text-left transition-all duration-200
                      ${
                        formData.reportType === type.value
                          ? "border-green-500 bg-green-500/20 text-white"
                          : "border-white/20 text-white/70 hover:bg-white/10"
                      }`}
                  >
                    <span className="text-lg">{type.icon}</span>
                    <span className="text-sm ml-2">{type.label}</span>
                    <p className="text-xs text-white/50 mt-1 ml-7">
                      {type.description}
                    </p>
                  </button>
                ))}
              </div>
              {errors.reportType && (
                <p className="text-red-400 text-xs mt-1">{errors.reportType}</p>
              )}
            </div>

            {/* Deskripsi */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">
                ✍️ Ceritakan Kejadiannya <span className="text-red-400">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={5}
                className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none
                  ${errors.description ? "border-red-500" : "border-white/20"}`}
                placeholder="Ceritakan apa yang terjadi, kapan, di mana, dan siapa yang terlibat..."
              />
              {errors.description && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Upload Bukti */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">
                📎 Lampirkan Bukti (opsional)
              </label>
              <div className="border-2 border-dashed border-white/30 rounded-lg p-4 text-center hover:border-green-500 transition cursor-pointer">
                <Upload className="w-8 h-8 text-white/50 mx-auto mb-2" />
                <p className="text-sm text-white/50">
                  Klik atau drag file ke sini
                </p>
                <p className="text-xs text-white/30">
                  JPG, PNG, MP4 (max 10MB)
                </p>
                <input type="file" className="hidden" />
              </div>
            </div>

            {/* Anonim */}
            <div className="mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isAnonymous}
                  onChange={(e) =>
                    setFormData({ ...formData, isAnonymous: e.target.checked })
                  }
                  className="w-4 h-4 text-green-500 rounded focus:ring-green-500"
                />
                <span className="text-sm text-white/80">
                  🕵️ Laporkan secara anonim (nama saya tidak akan muncul)
                </span>
              </label>
            </div>

            {/* Warning */}
            <div className="mb-6 p-3 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5" />
                <p className="text-xs text-yellow-300">
                  Jika kamu dalam bahaya segera, hubungi guru BK atau orang
                  dewasa terdekat. Laporan ini akan diproses dalam maksimal 3x24
                  jam oleh Dinas PPA Medan.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:shadow-xl transition flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Kirim Laporan ke Dinas PPA Medan
            </button>
          </form>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-white/50">
            📞 Butuh bantuan segera? Hubungi Dinas PPA Medan:{" "}
            <span className="font-semibold">(061) 1234567</span>
          </p>
        </div>
      </div>
    </Layout>
  );
}
