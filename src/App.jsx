import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardKota from "./pages/DashboardKota";
import LaporanAnak from "./pages/LaporanAnak";
import DaftarLaporan from "./pages/DaftarLaporan";
import IndikatorKLA from "./pages/IndikatorKLA";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardAdmin />} />
        <Route path="/dashboard-kota" element={<DashboardKota />} />
        <Route path="/laporan-anak" element={<LaporanAnak />} />
        <Route path="/laporan" element={<DaftarLaporan />} />
        <Route path="/indikator" element={<IndikatorKLA />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
