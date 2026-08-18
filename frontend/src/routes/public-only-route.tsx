import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/lib/auth";

export function PublicOnlyRoute() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
