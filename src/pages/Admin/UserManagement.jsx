import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../../components/Layout/Layout";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  UserPlus,
  Mail,
  Shield,
  Building2,
  School,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function UserManagement() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [users] = useState([
    {
      id: 1,
      name: "Admin Dinas PPA",
      email: "admin@medan.go.id",
      role: "admin",
      is_active: true,
      created_at: "2024-01-01",
    },
    {
      id: 2,
      name: "Kecamatan Medan Belawan",
      email: "belawan@medan.go.id",
      role: "kecamatan",
      district: "Medan Belawan",
      is_active: true,
      created_at: "2024-01-15",
    },
    {
      id: 3,
      name: "SD Negeri 060925",
      email: "sd060925@sekolah.id",
      role: "sekolah",
      school: "SD Negeri 060925 Medan Belawan",
      is_active: true,
      created_at: "2024-02-01",
    },
    {
      id: 4,
      name: "Budi Santoso",
      email: "budi@anak.id",
      role: "anak",
      school: "SD Negeri 060925",
      is_active: true,
      created_at: "2024-02-10",
    },
  ]);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const getRoleBadge = (role) => {
    const styles = {
      admin: "bg-purple-500/30 text-purple-200",
      kecamatan: "bg-blue-500/30 text-blue-200",
      sekolah: "bg-green-500/30 text-green-200",
      anak: "bg-yellow-500/30 text-yellow-200",
    };
    const labels = {
      admin: "Admin Pusat",
      kecamatan: "Kecamatan",
      sekolah: "Sekolah",
      anak: "Anak",
    };
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${styles[role]}`}>
        {labels[role]}
      </span>
    );
  };

  return (
    <Layout userRole="admin">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">
              👥 {t("userManagement.title")}
            </h1>
            <p className="text-white/70 mt-1">{t("userManagement.subtitle")}</p>
          </div>
          <button
            onClick={() => {
              setEditingUser(null);
              setShowModal(true);
            }}
            className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg transition"
          >
            <UserPlus size={18} /> {t("userManagement.addUser")}
          </button>
        </div>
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
            placeholder={t("userManagement.searchPlaceholder")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none"
        >
          <option value="all" className="text-gray-800">
            Semua Role
          </option>
          <option value="admin" className="text-gray-800">
            Admin
          </option>
          <option value="kecamatan" className="text-gray-800">
            Kecamatan
          </option>
          <option value="sekolah" className="text-gray-800">
            Sekolah
          </option>
          <option value="anak" className="text-gray-800">
            Anak
          </option>
        </select>
      </div>

      {/* Users Table */}
      <div className="card bg-white/10 backdrop-blur-lg border border-white/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  Nama
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  Email
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  Role
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  Instansi
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  Status
                </th>
                <th className="text-left py-3 text-sm font-medium text-white/70">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-white/10 hover:bg-white/5"
                >
                  <td className="py-3 text-sm font-medium text-white">
                    {user.name}
                  </td>
                  <td className="py-3 text-sm text-white/70">{user.email}</td>
                  <td className="py-3">{getRoleBadge(user.role)}</td>
                  <td className="py-3 text-sm text-white/70">
                    {user.district || user.school || "-"}
                  </td>
                  <td className="py-3">
                    {user.is_active ? (
                      <span className="flex items-center gap-1 text-green-400 text-sm">
                        <CheckCircle size={14} /> Aktif
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-red-400 text-sm">
                        <XCircle size={14} /> Nonaktif
                      </span>
                    )}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingUser(user);
                          setShowModal(true);
                        }}
                        className="text-blue-300 hover:text-blue-200 transition"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button className="text-red-300 hover:text-red-200 transition">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-white/20">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingUser ? "Edit User" : "Tambah User Baru"}
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nama Lengkap"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
              />
              {!editingUser && (
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                />
              )}
              <select className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white">
                <option value="admin" className="text-gray-800">
                  Admin
                </option>
                <option value="kecamatan" className="text-gray-800">
                  Kecamatan
                </option>
                <option value="sekolah" className="text-gray-800">
                  Sekolah
                </option>
                <option value="anak" className="text-gray-800">
                  Anak
                </option>
              </select>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                >
                  Batal
                </button>
                <button className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition">
                  {editingUser ? "Simpan" : "Tambah"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
