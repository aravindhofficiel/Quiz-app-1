import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // Not logged in
  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  // Role does not match
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
