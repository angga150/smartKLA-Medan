import React from "react";
import { Navigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

const ProtectedRoute = ({ children, roles = [] }) => {
  const { user, token } = useAuthStore();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    // Redirect based on user role
    const roleRedirects = {
      admin: "/dashboard",
      kecamatan: "/dashboard-kota",
      sekolah: "/dashboard-sekolah",
      anak: "/dashboard-anak",
    };
    return <Navigate to={roleRedirects[user.role] || "/"} replace />;
  }

  return children;
};

export default ProtectedRoute;
