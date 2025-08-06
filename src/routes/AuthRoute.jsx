// src/routes/AuthRoutes.js
import { Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/authentication/Login";
import Signup from "../pages/authentication/Signup";
import ForgotPassword from "../pages/authentication/ForgotPassword";
import { isLoggedIn } from "../utils/authUtils";

export default function AuthRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          isLoggedIn() ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthLayout>
              <Login />
            </AuthLayout>
          )
        }
      />
      <Route
        path="/register"
        element={
          isLoggedIn() ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthLayout>
              <Signup />
            </AuthLayout>
          )
        }
      />
      <Route
        path="/forgot-password"
        element={
          isLoggedIn() ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthLayout>
              <ForgotPassword />
            </AuthLayout>
          )
        }
      />
    </Routes>
  );
}
