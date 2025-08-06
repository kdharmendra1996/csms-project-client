import React, { useContext } from 'react';
import { DarkModeContext } from '../../theme/DarkModeContext';

const SidebarTitle = ({ isExpanded, title }) => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className="px-3 mt-6 select-none">
      {isExpanded && (
        <div className="relative">
          <h5
            className={`text-[11px] font-semibold tracking-widest uppercase mb-2 transition-colors duration-300 ${
              darkMode
                ? "text-green-300 opacity-90"
                : "text-green-700 opacity-80"
            }`}
          >
            {title}
          </h5>
          <div
            className={`h-[2px] w-14 rounded-full transition-all duration-500 ${
              darkMode
                ? "bg-gradient-to-r from-green-400 via-green-500 to-transparent"
                : "bg-gradient-to-r from-green-600 via-green-400 to-transparent"
            }`}
          />
        </div>
      )}
    </div>
  );
};

export default SidebarTitle;
