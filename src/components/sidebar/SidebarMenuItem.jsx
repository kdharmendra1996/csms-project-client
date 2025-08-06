import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import { DarkModeContext } from "../../theme/DarkModeContext";

const SidebarMenuItem = ({
  icon: Icon,
  label,
  isExpanded,
  isOpen,
  setIsOpen,
  subLinks = [],
  iconSize,
}) => {
  const { darkMode } = useContext(DarkModeContext);
  const calculatedSize = iconSize || (isExpanded ? 20 : 18);
  const menuId = `submenu-${label.toLowerCase().replace(/\s/g, "-")}`;

  return (
    <div className="relative group overflow-visible w-full">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full flex items-center 
          ${isExpanded ? "justify-between gap-3 px-4 py-2" : "justify-center px-3 py-3"}
          rounded-xl transition-all duration-300 text-sm md:text-xs font-medium
          ${darkMode
            ? "bg-blue-800 text-blue-300 shadow-neumorph-dark hover:border-blue-500"
            : "bg-white text-green-900 shadow-neumorph-light hover:border-green-400"}
          border border-transparent focus:outline-none focus:ring-2
          focus:ring-green-400 dark:focus:ring-blue-600 active:scale-[0.98] select-none`}
        aria-expanded={isOpen}
        aria-controls={menuId}
      >
        <div className={`flex items-center ${isExpanded ? "gap-3" : "justify-center w-full"}`}>
          {Icon && (
            <Icon size={calculatedSize} className="flex-shrink-0 drop-shadow-md" />
          )}
          {isExpanded && <span className="tracking-wide">{label}</span>}
        </div>

        {isExpanded &&
          (isOpen ? (
            <ChevronDown size={18} className={`transition-transform transform rotate-180 ${darkMode ? "text-blue-300" : "text-green-900"}`} />
          ) : (
            <ChevronRight size={18} className={`transition-transform ${darkMode ? "text-blue-300" : "text-green-900"}`} />
          ))}
      </button>

      {/* Submenu - Visible only when expanded */}
      {isExpanded && isOpen && (
        <div
          id={menuId}
          className="pl-10 mt-2 space-y-2 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 dark:scrollbar-thumb-blue-700"
        >
          {subLinks.map(({ path, label, icon: SubIcon }, i) => (
            <Link
              to={path}
              key={i}
              className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-sm text-xs sm:text-sm transition
              ${darkMode ? "bg-blue-900 text-blue-300 hover:bg-blue-700" : "bg-green-50 text-green-900 hover:bg-green-100"}`}
            >
              {SubIcon && <SubIcon size={16} className="flex-shrink-0" />}
              <span>{label}</span>
            </Link>
          ))}
        </div>
      )}

      {/* Tooltip Menu (for collapsed sidebar) */}
      {!isExpanded && (
        <div
          className={`absolute left-full top-1/2 -translate-y-1/2 z-20 ml-3
          hidden group-hover:flex flex-col w-56 p-3 space-y-2
          rounded-2xl backdrop-blur-md border shadow-lg
          bg-white/90 dark:bg-gray-900/90 border-blue-200 dark:border-blue-700`}
        >
          {subLinks.map(({ path, label, icon: SubIcon }, i) => (
            <Link
              to={path}
              key={i}
              className="flex items-center gap-3 px-4 py-2 rounded-lg font-semibold text-sm
              text-green-800 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-800"
            >
              {SubIcon && <SubIcon size={18} className="text-blue-600 dark:text-blue-400" />}
              <span>{label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SidebarMenuItem;
