import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // <-- Tambahkan
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Users,
  Building2,
  School,
  User,
  Sparkles,
} from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default function Login() {
  const { t } = useTranslation(); // <-- Tambahkan
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("admin");

  const roles = [
    { id: "admin", label: t("login.admin"), icon: Users },
    { id: "kota", label: t("login.city"), icon: Building2 },
    { id: "sekolah", label: t("login.school"), icon: School },
    { id: "anak", label: t("login.child"), icon: User },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div className="max-w-md w-full">
        {/* Language Switcher di pojok */}
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>

        {/* Logo */}
        <div className="text-center mb-8 animate-bounce">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 backdrop-blur-lg p-4 rounded-2xl shadow-xl">
              <ShieldCheck className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white">{t("app.name")}</h1>
          <p className="text-white/80 text-sm mt-1">{t("app.tagline")}</p>
        </div>

        {/* Card Login */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <p className="text-sm font-medium text-white mb-3">
            {t("login.selectRole")}
          </p>
          <div className="grid grid-cols-2 gap-2 mb-6">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`flex items-center justify-center gap-2 p-2 rounded-lg transition-all duration-200
                  ${
                    selectedRole === role.id
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
                      : "bg-white/20 text-white/80 hover:bg-white/30"
                  }`}
              >
                <role.icon size={16} />
                <span className="text-xs">{role.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-white mb-2">
                {t("login.email")}
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="admin@smartkla.id"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                {t("login.password")}
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              {t("login.login")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
