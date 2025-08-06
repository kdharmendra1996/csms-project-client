import React, { useContext } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { Link } from "react-router-dom";

const AnalyticsCard = ({ title, count, Icon, url, percentage, size = 18 }) => {
  const { darkMode } = useContext(DarkModeContext);

  const content = (
    <div
      className={`flex items-center justify-between p-5 rounded-lg w-full max-w-sm transition-all duration-300
        shadow-md border
        ${darkMode
          ? "bg-gradient-to-br from-blue-900 to-blue-700 text-white border-blue-800"
          : "bg-white text-gray-900 border-green-200"}
      `}
    >
      <div>
        <h2 className={`title-1 ${darkMode ? "text-blue-200" : "text-gray-500"}`}>
          {title}
        </h2>
        <div className="mt-2 flex items-baseline gap-2">
          <div className="text-lg font-extrabold">{count}</div>
          {/* Uncomment below if you want to show percentage */}
          {/* <span
            className={`text-sm font-semibold ${
              percentage?.includes("-") ? "text-red-500" : "text-green-600"
            }`}
          >
            {percentage}
          </span> */}
        </div>
      </div>

      <div
        className={`flex items-center justify-center p-2 rounded-2xl transition-all duration-300
          shadow-inner
          ${darkMode ? "bg-blue-800" : "bg-green-1"}
        `}
      >
        {Icon && <Icon size={size} className="text-white" />}
      </div>
    </div>
  );

  return url ? <Link to={`/dashboard${url}`}>{content}</Link> : content;
};

export default AnalyticsCard;
