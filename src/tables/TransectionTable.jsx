import React, { useContext } from 'react';
import { DarkModeContext } from '../theme/DarkModeContext';
import { transactions } from '../data/data';
import { Link } from 'react-router-dom';

export const TransectionTable = () => {
  const { darkMode } = useContext(DarkModeContext);

  // Theme-based base style
  const baseStyles = darkMode
    ? "bg-gradient-to-br from-blue-800 to-blue-900 text-white"
    : "bg-white  text-blue-900 backdrop-blur";

  const headerTextClass = darkMode ? "text-gray-200" : " t-1";
  const tableHeadClass = darkMode ? "text-gray-400 bg-blue-900  border-b-1 border border-white-400" : " t-1 backdrop-blur  border-b-1 border border-green-400";
  

  return (
    <div className={`rounded-lg shadow p-4 ${baseStyles}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`title-1 ${headerTextClass}`}>
          Recent Transactions
        </h2>
        <Link to="/transection/list" className="text-sm text-green-900 dark:text-blue-300 hover:underline">
          View All
        </Link>
      </div>
       <table className="w-full text-sm text-left border-collapse">
          <thead className={`${tableHeadClass} uppercase text-xs tracking-wider`}>
            <tr>
              <th className="py-3 px-4">Info</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Paid At</th>
            </tr>
          </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className={`border-b ${darkMode ? "border-blue-700" : "border-gray-200"} last:border-b-0`}>
              <td className="py-3 px-3 flex flex-col gap-0.5 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <img
                    src={tx.avatar}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {tx.name}
                    </p>
                    <span className="text-xs text-gray-400">{tx.starter}</span>
                  </div>
                </div>
              </td>
              <td className="py-3 px-3 whitespace-nowrap">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${tx.statusColor}`}
                >
                  {tx.status}
                </span>
              </td>
              <td className={`py-3 px-3 whitespace-nowrap text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                {tx.paidAt}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
