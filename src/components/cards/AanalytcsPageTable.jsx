import React, { useContext } from 'react';
import { FaEye } from 'react-icons/fa';
import { DarkModeContext } from '../../theme/DarkModeContext';

const AnalyticsPageTable = () => {
  const { darkMode } = useContext(DarkModeContext);

  const data = [
    { page: '/home', views: 1240, avgTime: '3m 12s', bounceRate: '35%' },
    { page: '/pricing', views: 890, avgTime: '2m 48s', bounceRate: '42%' },
    { page: '/contact', views: 675, avgTime: '1m 54s', bounceRate: '50%' },
    { page: '/about', views: 510, avgTime: '2m 05s', bounceRate: '38%' },
  ];

  const handleView = (page) => {
    console.log(`Viewing details for ${page}`);
    // Implement navigation or modal trigger
  };

  return (
    <div className="w-full max-w-full flex justify-center p-1">
      <div
        className={`w-full max-w-md rounded-lg shadow-lg p-4 sm:p-6 transition-colors duration-300
          ${darkMode ? 'bg-blue-900 text-white' : 'bg-white text-gray-900'}
        `}
      >
        <div className="mb-4 sm:mb-6">
          <h3 className="text-base sm:text-lg uppercase font-bold flex items-center gap-2">
            Page Analytics
          </h3>
          <p className={`text-xs sm:text-sm ${darkMode ? 'text-blue-200' : 'text-gray-500'}`}>
            Detailed insights on each page’s performance
          </p>
        </div>

        {/* Make table container scrollable on small devices */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border-collapse">
            <thead
              className={`text-[11px] sm:text-[12px] uppercase tracking-wider border-b border-solid
                ${darkMode ? 'border-blue-700 text-blue-200' : 'border-gray-200 text-gray-700'}
              `}
            >
              <tr>
                <th className="px-3 sm:px-6 py-2 font-semibold whitespace-nowrap">Page</th>
                <th className="px-3 sm:px-6 py-2 font-semibold whitespace-nowrap">Page Views</th>
                <th className="px-3 sm:px-6 py-2 font-semibold whitespace-nowrap">Avg. Time</th>
                <th className="px-3 sm:px-6 py-2 font-semibold whitespace-nowrap">Bounce Rate</th>
                <th className="px-3 sm:px-6 py-2 font-semibold whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr
                  key={index}
                  className={`border-b transition duration-150
                    ${darkMode ? 'border-blue-800 hover:bg-blue-800 text-white' : 'border-gray-100 hover:bg-green-50 text-black'}
                  `}
                >
                  <td className="px-3 sm:px-6 py-3 font-medium whitespace-nowrap">{row.page}</td>
                  <td className="px-3 sm:px-6 py-3 whitespace-nowrap">{row.views.toLocaleString()}</td>
                  <td className="px-3 sm:px-6 py-3 whitespace-nowrap">{row.avgTime}</td>
                  <td className="px-3 sm:px-6 py-3 whitespace-nowrap">{row.bounceRate}</td>
                  <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                    <button
                      onClick={() => handleView(row.page)}
                      aria-label={`View analytics for ${row.page}`}
                      className={`flex items-center gap-1 font-medium transition
                        ${darkMode ? 'text-green-300 hover:text-green-400' : 'text-green-600 hover:text-green-800'}
                      `}
                    >
                      <FaEye className="text-xs sm:text-sm" />
                      <span className="hidden sm:inline">View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPageTable;
