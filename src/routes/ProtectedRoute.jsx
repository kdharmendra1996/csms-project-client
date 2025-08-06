// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { isLoggedIn, getToken, isTokenExpired } from "../utils/authUtils";

const ProtectedRoute = () => {
  const token = getToken();
  const expired = isTokenExpired(token);

  if (!isLoggedIn() || !token || expired) {
    // Optionally: clear login data on expiry
    localStorage.removeItem("data");
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
