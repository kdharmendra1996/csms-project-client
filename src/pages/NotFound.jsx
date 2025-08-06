import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { DarkModeContext } from "../theme/DarkModeContext";
import { FaArrowLeft } from "react-icons/fa";

const NotFound = () => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen text-center px-4 ${
        darkMode ? "bg-blue-950 text-white" : "bg-gray-100 text-green-900"
      }`}
    >
      <h1 className="text-[8rem] sm:text-[10rem] font-bold text-green-500">404</h1>
      <p className="text-2xl sm:text-3xl font-semibold mb-4">Page Not Found</p>
      <p className="text-base sm:text-lg max-w-md mb-6 opacity-80">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/dashboard"
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg shadow-md font-medium transition duration-300 ${
          darkMode
            ? "bg-blue-700 hover:bg-green-600 text-white"
            : "bg-blue-600 hover:bg-green-500 text-white"
        }`}
      >
        <FaArrowLeft /> Go to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
