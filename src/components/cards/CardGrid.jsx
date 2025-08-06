import React, { useContext } from "react";
import {
  FaChargingStation,
  FaBatteryFull,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { DarkModeContext } from "../../theme/DarkModeContext";

const cardData = [
  { id: 1, icon: <FaChargingStation />, heading: "Charger", title: "Fast Charging" },
  { id: 2, icon: <FaBatteryFull />, heading: "Battery", title: "100% Full" },
  { id: 3, icon: <FaMapMarkerAlt />, heading: "Location", title: "New York" },
  { id: 4, icon: <FaClock />, heading: "Uptime", title: "24 Hours" },
  { id: 5, icon: <FaChargingStation />, heading: "Charger", title: "Station 5" },
  { id: 6, icon: <FaBatteryFull />, heading: "Battery", title: "75% Left" },
  { id: 7, icon: <FaMapMarkerAlt />, heading: "Location", title: "Los Angeles" },
  { id: 8, icon: <FaClock />, heading: "Last Seen", title: "2 hrs ago" },
];

const CardGrid = () => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {cardData.map(({ id, icon, heading, title }) => (
        <div
          key={id}
          className={`
            group transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl rounded-xl p-6
            ${darkMode
              ? "bg-gradient-to-br from-blue-900 via-blue-950 to-blue-800 text-white border border-blue-800/40"
              : "bg-white border border-blue-100 text-gray-800 shadow-sm"}
          `}
        >
          <div className="mb-4 text-3xl icons-1 group-hover:scale-110 transition-transform duration-200">
            {icon}
          </div>
          <h3 className={`text-xs font-semibold uppercase tracking-wide mb-1 ${darkMode ? "text-blue-300" : "text-gray-500"}`}>
            {heading}
          </h3>
          <p className={`text-lg font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
            {title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CardGrid;
