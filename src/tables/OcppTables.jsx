import React, { useContext } from "react";
import { FaCheck } from "react-icons/fa";
import { data } from "../data/data";
import { DarkModeContext } from "../theme/DarkModeContext";

const OcppTable = () => {
  const { darkMode } = useContext(DarkModeContext);

  const statusColor = (status) => {
    if (darkMode) {
      switch (status) {
        case "Available":
          return "bg-green-700 text-white";
        case "Charging":
          return "bg-green-600 text-white";
        case "Faulted":
          return "bg-red-700 text-white";
        case "Maintenance":
          return "bg-yellow-600 text-black";
        default:
          return "bg-gray-700 text-white";
      }
    } else {
      switch (status) {
        case "Available":
          return "bg-green-100 text-green-800";
        case "Charging":
          return "bg-green-600 text-white";
        case "Faulted":
          return "bg-red-100 text-red-700";
        case "Maintenance":
          return "bg-yellow-100 text-yellow-800";
        default:
          return "bg-gray-100 text-gray-700";
      }
    }
  };

  const baseStyles = darkMode ? "bg-blue-900 text-white" : "bg-white";
  const headerTextClass = darkMode ? "text-gray-200" : "text-black";
  const tableHeadClass = darkMode ? "text-gray-400 bg-blue-900" : "bg-white border-b";
  const rowHoverClass = darkMode
    ? "hover:bg-blue-800 hover:text-green-300"
    : "hover:bg-green-50 hover:text-green-500";

  return (
    <div className={`max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6 rounded-lg shadow-xl ${baseStyles}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h2 className={`text-lg font-bold ${headerTextClass}`}>OCPP Charge Points Status</h2>
        <p className={`flex items-center gap-2 text-sm ${darkMode ? "text-gray-300" : "text-gray-800"}`}>
          <FaCheck className="text-green-500" /> 30 done this month
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border-collapse rounded-lg overflow-hidden">
          <thead className={`text-[11px] md:text-xs uppercase font-semibold tracking-wide ${tableHeadClass}`}>
            <tr>
              <th className="px-6 py-3 text-left whitespace-nowrap">Charge Point</th>
              <th className="px-6 py-3 text-left whitespace-nowrap">Status</th>
              <th className="px-6 py-3 text-left whitespace-nowrap">Location</th>
              <th className="px-6 py-3 text-left whitespace-nowrap">Last Seen</th>
            </tr>
          </thead>
          <tbody
            className={`${
              darkMode ? "text-gray-300 divide-gray-800" : "text-green-700 divide-green-100"
            } divide-y`}
          >
            {data.map(({ id, chargePoint, status, location, lastSeen }) => (
              <tr key={id} className={`transition ${rowHoverClass} border-b last:border-b-0`}>
                <td className="px-6 py-4 font-semibold whitespace-nowrap">
                  <span className={darkMode ? "text-white" : "text-black"}>{chargePoint}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${statusColor(status)}`}>
                    {status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{location}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{lastSeen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OcppTable;
