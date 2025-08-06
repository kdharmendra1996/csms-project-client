// src/routes/AppRoutes.js
import { BrowserRouter as Router } from "react-router-dom";
import AuthRoutes from "./AuthRoute";
import MainRoutes from "./MainRoute";


export default function AppRoutes() {
  return (
    <Router>
      <>
        <AuthRoutes />
        <MainRoutes />
      </>
    </Router>
  );
}
