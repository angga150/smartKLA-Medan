import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 🔥 IMPORT
import {
  LayoutDashboard,
  Building2,
  FileText,
  AlertTriangle,
  BarChart3,
  LogOut,
  Menu,
  X,
  User,
  Bell,
  ShieldCheck,
} from "lucide-react";
import LanguageSwitcher from "../LanguageSwitcher"; // 🔥 IMPORT COMPONENT

const sidebarItems = [
  {
    path: "/dashboard",
    icon: LayoutDashboard,
    labelKey: "nav.dashboard",
    roles: ["admin", "kota"],
  },
  {
    path: "/indikator",
    icon: BarChart3,
    labelKey: "nav.indicators",
    roles: ["admin", "kota"],
  },
  {
    path: "/laporan",
    icon: FileText,
    labelKey: "nav.reports",
    roles: ["admin", "kota", "sekolah"],
  },
  {
    path: "/laporan-anak",
    icon: AlertTriangle,
    labelKey: "nav.newReport",
    roles: ["anak", "sekolah"],
  },
  {
    path: "/profile",
    icon: User,
    labelKey: "nav.profile",
    roles: ["admin", "kota", "sekolah", "anak"],
  },
];

export default function Layout({ children, userRole = "admin" }) {
  const { t } = useTranslation(); // 🔥 PAKAI HOOK
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const filteredItems = sidebarItems.filter((item) =>
    item.roles.includes(userRole),
  );

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"} bg-gray-900/95 backdrop-blur-lg border-r border-white/10 shadow-2xl`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-purple-400" />
              {sidebarOpen && (
                <span className="font-bold text-lg bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Smart<span className="text-white">KLA</span>
                </span>
              )}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 rounded-lg hover:bg-white/10 transition text-white"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Navigation - pakai t() untuk label */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {filteredItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 
                  ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }
                  ${!sidebarOpen && "justify-center"}`
                }
              >
                <item.icon size={20} />
                {sidebarOpen && <span>{t(item.labelKey)}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="p-3 border-t border-white/10">
            <button
              onClick={handleLogout}
              className={`flex items-center gap-3 px-4 py-3 text-red-400 rounded-lg transition-all duration-200 
                hover:bg-red-500/20 hover:text-red-300 w-full
                ${!sidebarOpen && "justify-center"}`}
            >
              <LogOut size={20} />
              {sidebarOpen && <span>{t("nav.logout")}</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-20"}`}
      >
        {/* Header dengan Language Switcher */}
        <header className="sticky top-0 z-30 bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg">
          <div className="flex items-center justify-between px-6 py-3">
            <h1 className="text-xl font-semibold text-white">
              {t("app.title")}
            </h1>
            <div className="flex items-center gap-4">
              {/* 🔥 TOMBAH LANGUAGE SWITCHER DI SINI */}
              <LanguageSwitcher />

              <button className="relative p-2 text-white/80 hover:bg-white/10 rounded-lg transition">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-semibold text-sm">
                    {userRole === "admin"
                      ? "AD"
                      : userRole === "kota"
                        ? "KB"
                        : "AN"}
                  </span>
                </div>
                {sidebarOpen && (
                  <div>
                    <p className="text-sm font-medium text-white">
                      {userRole === "admin"
                        ? "Admin"
                        : userRole === "kota"
                          ? "Pemkot Bandung"
                          : "Anak"}
                    </p>
                    <p className="text-xs text-white/60">
                      {userRole === "admin"
                        ? "Pusat"
                        : userRole === "kota"
                          ? "Kota Bandung"
                          : "SD Negeri 1"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
