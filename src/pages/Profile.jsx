import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout/Layout";
import {
  User,
  Mail,
  Building2,
  Shield,
  Edit2,
  Save,
  Lock,
  Bell,
} from "lucide-react";

export default function Profile() {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "Admin Smart KLA",
    email: "admin@smartkla.id",
    role: "Admin Pusat",
    institution: "Kementerian PPA",
    phone: "0812-3456-7890",
  });

  const handleSave = () => {
    setIsEditing(false);
    alert(t("profile.title") + " saved!");
  };

  return (
    <Layout userRole="admin">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">👤 {t("profile.title")}</h1>
          <p className="text-gray-500 mt-1">
            {t("profile.subtitle")}
          </p>
        </div>

        {/* Profile Card */}
        <div className="card mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              {t("profile.accountInfo")}
            </h2>
            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                isEditing
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-primary-600 text-white hover:bg-primary-700"
              }`}
            >
              {isEditing ? <Save size={16} /> : <Edit2 size={16} />}
              {isEditing ? t("profile.save") : t("profile.edit")}
            </button>
          </div>

          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-3xl text-primary-600 font-bold">AD</span>
            </div>

            {/* Form */}
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <User size={14} className="inline mr-1" /> {t("profile.fullName")}
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  ) : (
                    <p className="text-gray-800 py-2">{formData.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Mail size={14} className="inline mr-1" /> {t("profile.email")}
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  ) : (
                    <p className="text-gray-800 py-2">{formData.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Shield size={14} className="inline mr-1" /> {t("profile.role")}
                  </label>
                  <p className="text-gray-800 py-2">{formData.role}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Building2 size={14} className="inline mr-1" /> {t("profile.institution")}
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          institution: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  ) : (
                    <p className="text-gray-800 py-2">{formData.institution}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    📞 {t("profile.phone")}
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  ) : (
                    <p className="text-gray-800 py-2">{formData.phone}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Card */}
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Lock size={18} /> {t("profile.security")}
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <div>
                <p className="font-medium text-gray-800">{t("profile.changePassword")}</p>
                <p className="text-xs text-gray-400">
                  {t("profile.changePasswordDesc")}
                </p>
              </div>
              <button className="text-primary-600 text-sm hover:underline">
                Ubah →
              </button>
            </div>
            <div className="flex justify-between items-center py-2">
              <div>
                <p className="font-medium text-gray-800">{t("profile.twoFactor")}</p>
                <p className="text-xs text-gray-400">
                  {t("profile.twoFactorDesc")}
                </p>
              </div>
              <button className="text-primary-600 text-sm hover:underline">
                Aktifkan →
              </button>
            </div>
          </div>
        </div>

        {/* Notification Card */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Bell size={18} /> {t("profile.notifications")}
          </h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">
                {t("profile.emailAlert")}
              </span>
              <input
                type="checkbox"
                defaultChecked
                className="toggle toggle-primary"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">
                {t("profile.dashboardAlert")}
              </span>
              <input
                type="checkbox"
                defaultChecked
                className="toggle toggle-primary"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">
                {t("profile.monthlyReport")}
              </span>
              <input type="checkbox" className="toggle toggle-primary" />
            </label>
          </div>
        </div>
      </div>
    </Layout>
  );
}
