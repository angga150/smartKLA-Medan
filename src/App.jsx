import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardKota from "./pages/DashboardKota";
import DashboardSekolah from "./pages/DashboardSekolah";
import DashboardAnak from "./pages/DashboardAnak";
import LaporanAnak from "./pages/LaporanAnak";
import DaftarLaporan from "./pages/DaftarLaporan";
import IndikatorKLA from "./pages/IndikatorKLA";
import Profile from "./pages/Profile";
import UserManagement from "./pages/Admin/UserManagement";
import ReportExport from "./pages/Admin/ReportExport";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["admin"]}>
              <DashboardAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard-kota"
          element={
            <ProtectedRoute roles={["kecamatan"]}>
              <DashboardKota />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard-sekolah"
          element={
            <ProtectedRoute roles={["sekolah"]}>
              <DashboardSekolah />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard-anak"
          element={
            <ProtectedRoute roles={["anak"]}>
              <DashboardAnak />
            </ProtectedRoute>
          }
        />
        <Route
          path="/laporan-anak"
          element={
            <ProtectedRoute roles={["anak", "sekolah"]}>
              <LaporanAnak />
            </ProtectedRoute>
          }
        />
        <Route
          path="/laporan"
          element={
            <ProtectedRoute roles={["admin", "kecamatan", "sekolah"]}>
              <DaftarLaporan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/indikator"
          element={
            <ProtectedRoute roles={["admin", "kecamatan"]}>
              <IndikatorKLA />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute roles={["admin", "kecamatan", "sekolah", "anak"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute roles={["admin"]}>
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/export"
          element={
            <ProtectedRoute roles={["admin"]}>
              <ReportExport />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
