import React, { useContext } from "react";
import { FaEye } from "react-icons/fa";
import { DarkModeContext } from "../theme/DarkModeContext";
import { users } from "../data/data";
import { getStatusColorClass } from "../helpers/themeUtils";
import { Link } from "react-router-dom";

const UserTable = () => {
  const { darkMode } = useContext(DarkModeContext);

  const baseStyles = darkMode
    ? "bg-gradient-to-br from-blue-800 to-blue-900 text-white"
    : "bg-white backdrop-blur";

  const headerBg = darkMode ? "bg-blue-900 text-gray-300" : "bg-white  t-1 backdrop-blur";
  const stickyCellBg = darkMode ? "bg-gradient-to-br from-blue-800 to-blue-900 text-white" : "bg-white";

  return (
    <div className={`rounded-lg shadow p-4 ${baseStyles}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`title-1 ${darkMode?"text-white":"t-1"}`}>New Users</h2>
        <Link to="/dashboard/users" className="text-sm text-green-900 dark:text-blue-300 hover:underline">
          View All
        </Link>
      </div>

      <div className="overflow-x-auto w-full hide-scrollbar">
        <table className="text-sm text-left border-collapse min-w-[700px] w-full">
          <thead className={`text-xs uppercase border border-b-1 border-green-400  sticky top-0 z-10 ${headerBg}`}>
            <tr>
              <th className="py-2 px-3">User</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Joined At</th>
              <th className="py-2 px-3">Planned</th>
              <th className={`py-2 px-3 sticky right-0 z-20 ${stickyCellBg}`}></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const textColor = getStatusColorClass(user.statusColor, "text");
              const dotColor = getStatusColorClass(user.statusColor, "bg");

              return (
                <tr key={user.id} className={`border-b ${darkMode ? "border-blue-700" : "border-gray-200"} last:border-b-0`}>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                          {user.name}
                        </p>
                        <span className="text-xs text-gray-400">{user.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className={`flex items-center gap-2 font-semibold ${textColor}`}>
                      <span className={`w-3 h-3 rounded-full block ${dotColor}`}></span>
                      {user.status}
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="font-medium">{user.joinedDate}</span>
                    <div className="text-xs text-gray-400">{user.joinedTime}</div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">{user.plan}</td>
                  <td className={`py-3 px-3 text-center sticky right-0 z-10 ${stickyCellBg}`}>
                    <button
                      title="View Details"
                      className="text-blue-800 hover:text-700"
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;
