import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { HiHome } from "react-icons/hi";
import { DarkModeContext } from "../theme/DarkModeContext";

const Breadcrumb = ({ paths = [] }) => {
  const { darkMode } = useContext(DarkModeContext);

  const bgClass = darkMode ? "bg-blue-900/60 text-blue-100" : "bg-green-50 t-1";
  const linkClass = darkMode
    ? "text-blue-200 hover:text-white"
    : "t-1 hover:text-blue-900";
  const currentClass = darkMode ? "text-blue-400 font-medium" : "t-1 font-medium";
  const dividerClass = darkMode ? "text-blue-500" : "t-1";

  return (
    <div className="w-full max-w-6xl mx-auto">
      <nav
        className={`flex px-5 py-3 text-xs rounded-md shadow-sm backdrop-blur ${bgClass}`}
        aria-label="Breadcrumb"
      >
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <Link to="/" className={`inline-flex items-center ${linkClass}`}>
              <HiHome className="mr-2 w-4 h-4" />
              Home
            </Link>
          </li>

          {paths.map((path, idx) => (
            <li key={idx} className="inline-flex items-center">
              <div className="flex items-center">
                <svg
                  className={`w-3 h-3 mx-2 ${dividerClass}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M7.05 4.05a1 1 0 011.414 0L14 9.586a1 1 0 010 1.414l-5.536 5.536a1 1 0 01-1.414-1.414L11.586 10 7.05 5.464a1 1 0 010-1.414z" />
                </svg>
                {path.to ? (
                  <Link to={path.to} className={linkClass}>
                    {path.label}
                  </Link>
                ) : (
                  <span className={currentClass}>{path.label}</span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumb;
