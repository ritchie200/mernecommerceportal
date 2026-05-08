import { Navigate, Outlet } from "react-router-dom";
import LoadingState from "./LoadingState.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminRoute() {
  const { isAdmin, isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingState label="Checking admin access" />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return <Outlet />;
}
