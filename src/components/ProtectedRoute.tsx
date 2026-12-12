import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isSessionValid, useAuthStore } from "../store/useAuthStore";

function ProtectedRoute() {
  const token = useAuthStore((state) => state.token);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();
  const valid = isSessionValid(token, expiresAt);

  const expired = Boolean(token) && !valid;

  useEffect(() => {
    if (expired) logout("Your session has expired. Please sign in again.");
  }, [expired, logout]);

  if (!valid) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
