import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import Users from "../pages/users/Users";
import Crm from "../pages/dashboard/Crm";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* DEFAULT */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route
          path="/logout"
          element={<Navigate to="/page_dashboard" replace />}
        />

        {/* GUEST ONLY (LOGIN) */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* PROTECTED APP */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/page_dashboard" element={<Dashboard />} />
            <Route path="/page_users" element={<Users />} />
            <Route path="/crm" element={<Crm />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
