import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  FileText,
  AlertTriangle,
  BarChart3,
  User,
  ShieldCheck,
} from "lucide-react";

const menuItems = [
  {
    path: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    roles: ["admin", "kota"],
  },
  {
    path: "/indikator",
    icon: BarChart3,
    label: "Indikator KLA",
    roles: ["admin", "kota"],
  },
  {
    path: "/laporan",
    icon: FileText,
    label: "Daftar Laporan",
    roles: ["admin", "kota", "sekolah"],
  },
  {
    path: "/laporan-anak",
    icon: AlertTriangle,
    label: "Buat Laporan",
    roles: ["anak", "sekolah"],
  },
  {
    path: "/profile",
    icon: User,
    label: "Profile",
    roles: ["admin", "kota", "sekolah", "anak"],
  },
];

export default function Sidebar({ userRole, isOpen }) {
  const filteredItems = menuItems.filter((item) =>
    item.roles.includes(userRole),
  );

  return (
    <nav className="flex-1 px-3 py-4 space-y-1">
      {filteredItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 text-gray-700 rounded-lg transition-all duration-200 
            hover:bg-primary-50 hover:text-primary-600
            ${isActive ? "bg-primary-50 text-primary-600 font-semibold" : ""}
            ${!isOpen && "justify-center"}`
          }
        >
          <item.icon size={20} />
          {isOpen && <span>{item.label}</span>}
        </NavLink>
      ))}
    </nav>
  );
}
