import { useContext } from "react";
import { Link } from "react-router-dom";
import { DarkModeContext } from "../../theme/DarkModeContext";

const SidebarLink = ({ isExpanded, icon: Icon, label, to, iconSize }) => {
  const { darkMode } = useContext(DarkModeContext);

  const baseClasses = `
    flex items-center 
    ${isExpanded ? "justify-start gap-4 px-5 py-3" : "justify-center px-3 py-3"} 
    rounded-xl transition-all duration-300 active:scale-95 select-none font-medium tracking-wide
  `;

  const darkClasses =
    "bg-blue-800 text-blue-300 shadow-neumorph-dark border border-transparent hover:border-blue-500 hover:shadow-blue-900/50";

  const lightClasses =
    "bg-white text-green-900 shadow-neumorph-light border border-transparent hover:border-green-400 hover:shadow-md";

  // Adjust icon size based on sidebar expansion
  const calculatedSize = iconSize || (isExpanded ? 20 : 18);

  return (
    <Link
      to={to}
      className={`${baseClasses} ${darkMode ? darkClasses : lightClasses}`}
    >
      {Icon && (
        <Icon
          style={{ width: calculatedSize, height: calculatedSize }}
          className="drop-shadow-sm flex-shrink-0"
        />
      )}
      {isExpanded && (
        <span className="font-semibold text-[12px] tracking-wide">{label}</span>
      )}
    </Link>
  );
};

export default SidebarLink;
