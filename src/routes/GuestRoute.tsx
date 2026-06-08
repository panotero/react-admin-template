import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function GuestRoute() {
  const token = useAuthStore((s) => s.token);

  const isAuth = !!token && token !== "undefined" && token !== "null";

  if (isAuth) {
    return <Navigate to="/page_dashboard" replace />;
  }

  return <Outlet />;
}
