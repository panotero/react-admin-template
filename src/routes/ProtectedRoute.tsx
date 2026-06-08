import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute() {
  const token = useAuthStore((s) => s.token);

  const isAuth = !!token && token !== "undefined" && token !== "null";

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
