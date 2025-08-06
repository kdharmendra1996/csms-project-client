import React, { useContext, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Breadcrumb from "../components/Breadcrumb";
import Pagination from "../components/Pagination";
import { DarkModeContext } from "../theme/DarkModeContext";
import { users } from "../data/data"; // Each user should have: id, name, email, avatar, status, role

const UserList = () => {
  const { darkMode } = useContext(DarkModeContext);

  const usersPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(users.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Suspended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
   <div className="relative min-h-screen overflow-hidden bg-gray-100">
  {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

  <div
    className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
      darkMode
        ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
        : ""
    }`}
  >
      <Breadcrumb
        paths={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "Users", to: "/dashboard/users" },
          { label: "User Table" },
        ]}
      />
      <section className="p-2 mt-4">
        <div className={`overflow-x-auto rounded-0 p-6 ${darkMode ? "bg-blue-800" : "bg-white"}`}>
          <table className="min-w-full border-collapse">
            <thead
              className={`sticky top-0 z-10 uppercase text-xs font-semibold ${
                darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
              }`}
            >
              <tr>
                <th className="px-6 py-3">#</th>
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user) => (
                <tr key={user.id} className="border-b hover:bg-green-50 transition">
                  <td className="px-6 py-4 font-medium">{user.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                            darkMode ? "bg-blue-600" : "bg-gray-500"
                          }`}
                        >
                          {getInitials(user.name)}
                        </div>
                      )}
                      <span className={`font-semibold text-sm ${darkMode ? "text-white" : "text-black"}`}>{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{user.role}</td>
                  <td className="px-6 py-4 flex items-center space-x-4">
                    <button className="text-amber-300 hover:text-green-900" title="Edit">
                      <FaEdit />
                    </button>
                    <button className="text-red-300 hover:text-red-600" title="Delete">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            totalItems={users.length}
            itemsPerPage={usersPerPage}
          />
        </div>
      </section>
    </div>
    </div>
  );
};

export default UserList;
