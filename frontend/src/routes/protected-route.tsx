import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { AppLayout } from "@/layouts/app-layout";

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}
