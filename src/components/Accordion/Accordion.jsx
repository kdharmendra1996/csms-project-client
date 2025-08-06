import React, { useContext } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";

const Accordion = ({ isOpen, toggle, title, icon, children }) => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className="w-full mt-2 mb-2">
      <button
        type="button"
        onClick={toggle}
        className={`w-full flex justify-between items-center px-4 py-3 mt-4 shadow-sm transition-all duration-300 focus:outline-none focus:ring-1
          ${darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white hover:bg-blue-800" : "bg-white t-1 hover:bg-gray-100"}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${title}`}
      >
        <span className="flex items-center gap-2 font-medium text-sm md:text-base">
          {icon} {title}
        </span>
        <span
          className={`transform transition-transform duration-300 text-lg ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      <div
        id={`accordion-content-${title}`}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[1000px] opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`p-6 rounded space-y-4 text-sm md:text-base transition-colors duration-300 ${
            darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-gray-200"
              : "bg-white text-black"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
