import React, { useContext } from 'react';
import { TbDeviceLandlinePhone } from 'react-icons/tb';
import { DarkModeContext } from '../theme/DarkModeContext';
import { floatingSelect } from './inputs/Select';

const TariffInfo = ({ org }) => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div>
      {/* Tariff Info Container */}
     <div
      className={`mt-4 p-6 shadow space-y-6 transition-colors duration-300 ${
        darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
      }`}
    >
        
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 ">
              <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-100'}`}>
              <TbDeviceLandlinePhone size={22} className={darkMode ? 'text-blue-200' : 'text-green-600'} />
            </div>
            <h2 className="font-semibold text-black text-lg">Tariff Information</h2>
          </div>
        </div>

        {/* Select Field */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {floatingSelect("Rate Card", "status", org?.name, [
            "PES-T7-Z123",
            "Inactive",
            "Pending",
          ])}
        </div>

        {/* First Table */}
        <div className="mt-2">
          <table className="w-full table-auto border-collapse text-sm">
            <thead
              className={`sticky top-0 z-10 text-[10px] font-semibold uppercase ${
                darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
              }`}
            >
              <tr>
                {["Connection fee", "Minimum balance", "Tax Rate"].map((col, idx) => (
                  <th key={idx} className="px-4 py-2 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={`text-[11px] ${darkMode ? "text-white" : "text-gray-800"}`}>
              {/* Table rows go here */}
            </tbody>
          </table>
        </div>

        {/* Second Table */}
        <div className="mt-2">
          <table className="w-full table-auto border-collapse text-sm">
            <thead
              className={`sticky top-0 z-10 text-[10px] font-semibold uppercase ${
                darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
              }`}
            >
              <tr>
                {["Time slots (Hours)", "Fixed Rate", "Per Unit Rate"].map((col, idx) => (
                  <th key={idx} className="px-4 py-2 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={`text-[11px] ${darkMode ? "text-white" : "text-gray-800"}`}>
              {/* Table rows go here */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TariffInfo;
