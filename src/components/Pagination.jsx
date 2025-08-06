import React, { useContext } from "react";
import { DarkModeContext } from "../theme/DarkModeContext";

const Pagination = ({ totalPages, currentPage, onPageChange, totalItems, itemsPerPage }) => {
  const { darkMode } = useContext(DarkModeContext);

  const indexOfFirstUser = (currentPage - 1) * itemsPerPage;
  const indexOfLastUser = currentPage * itemsPerPage;

  const baseBtn =
    "px-3 py-1 rounded transition-colors duration-200 font-medium";
  const activeBtn = darkMode
    ? "bg-blue-700 text-white text-sm"
    : " bg-green-500 text-sm text-white";
  const defaultBtn = darkMode
    ? "bg-blue-100 text-blue-800 hover:bg-blue-200 text-xs"
    : "bg-green-100 text-green-800 text-xs hover:bg-green-200";

  const navBtn = darkMode
    ? "bg-blue-100 text-blue-800 text-xs hover:bg-blue-200 disabled:opacity-50"
    : "bg-green-100 text-green-800 text-xs hover:bg-green-200 disabled:opacity-50";

  return (
    <div className="flex justify-between items-center mt-4 flex-wrap gap-2">
      <p className={`text-sm ${darkMode ? "text-blue-100" : "text-gray-600"}`}>
        Showing {indexOfFirstUser + 1}-{Math.min(indexOfLastUser, totalItems)} of {totalItems}
      </p>
      <div className="flex space-x-2">
        <button
          className={` text-3xl ${baseBtn} ${navBtn}`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx + 1}
            onClick={() => onPageChange(idx + 1)}
            className={`bg-green ${baseBtn} ${
              currentPage === idx + 1 ? activeBtn : defaultBtn
            }`}
          >
            {idx + 1}
          </button>
        ))}
        <button
          className={`${baseBtn} ${navBtn}`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
