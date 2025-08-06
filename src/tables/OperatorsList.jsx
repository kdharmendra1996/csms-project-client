import React, { useContext, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { FiSearch, FiFilter } from "react-icons/fi";
import { IoAddCircle } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Breadcrumb from "../components/Breadcrumb";
import Pagination from "../components/Pagination";
import { DarkModeContext } from "../theme/DarkModeContext";
import { deleteUser, deleteUserCompletely } from "../hooks/userActions";
import AddButton from "../components/AddButton";
import TopBarWithSearchFilterAdd from "../components/TopBarWithSearchFilterAdd";

const OperatorsList = ({ operators, totalPages, totalElements }) => {
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const role = userInfo?.roles;
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  

  const operatorPerPage = 5;

  // Filtered operators by name or email
  const filteredOperators = operators?.filter((operator) => {
    const term = searchTerm.toLowerCase();
    return (
      operator.firstName.toLowerCase().includes(term) ||
      operator.lastName.toLowerCase().includes(term) ||
      operator.email.toLowerCase().includes(term)
    );
  });

  // Pagination Logic
  const indexOfLastOperator = currentPage * operatorPerPage;
  const indexOfFirstOperator = indexOfLastOperator - operatorPerPage;
  const currentOperators = filteredOperators.slice(indexOfFirstOperator, indexOfLastOperator);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Handle search term change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  // Handle delete user action
const handleDelete = async (userId, createdAt) => {
  const confirm = window.confirm("Are you sure you want to delete this user?");
  if (!confirm) return;

  try {
    await dispatch(deleteUser(userInfo?.pesId, userId, createdAt));
   // toast.success("User deleted successfully");
    navigate("/dashboard")
  } catch (err) {
    const message = typeof err === "string" ? err : err?.message || "Failed to delete user";
    toast.error(message);
  }
};


  return (
    <section
      className={`w-full mx-auto p-4   transition-colors rounded-sm ${darkMode ? "bg-blue-950 text-white" : "bg-white"}`}
    >
    
 <TopBarWithSearchFilterAdd
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onFilterClick={() => setShowFilterModal(true)}
          showFilter={true}
          allowedRoles={["ADMIN", "SUPER_ADMIN"]}
          currentRole={role}
          addButtonLabel="Add"
          addButtonTo="/dashboard/admin/new-operators"
        />
      <div className="overflow-x-auto t-scrollbar">
        <div className="max-w-[920px] w-full">
          <table className="min-w-[900px] w-full border-collapse">
             <thead
              className={`sticky top-0 z-10 text-[12px] font-normal uppercase
                 ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
                }`}
            >
              <tr>
                {[
                  "#",
                  "Full Name",
                  "Create Date",
                  "Admin ID",
                  "Enabled",
                  "Org Id",
                  "Password",
                  "Phone Number",
                  "Email Id",
                  "Role Name",
                  "Update Date",
                  "Create Date",
                  "Actions",
                ].map((col, idx) => (
                  <th key={idx} className="px-2 sm:px-3 py-2 whitespace-nowrap text-center min-w-[50px]">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={`text-[12px] ${darkMode ? "text-white" : "text-gray-800"}`}>
              {currentOperators.length > 0 ? (
                currentOperators.map((operator, index) => (
                 <tr
  key={index}
  className={`transition ${
    darkMode
      ? "hover:bg-blue-800 hover:text-green-300"
      : "hover:bg-green-50 hover:text-green-500"
  } border-b last:border-b-0`}
>

                    <td className="px-2 sm:px-3 py-2 t-1 font-bold text-center">{indexOfFirstOperator + index + 1}</td>
                    <td className="px-4 py-2 text-[12px] font-semibold">
                      <Link
                        to={`/dashboard/update/update-operators/${operator.userId}/${operator.firstName}`}
                        className="flex items-center gap-2 w-full h-full"
                      >
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-600 flex items-center justify-center flex-shrink-0">
                          <span className="font-medium t-1 dark:text-gray-300 uppercase">
                            {operator.firstName?.slice(0, 1)}
                            {operator.lastName?.slice(0, 1)}
                          </span>
                        </div>
                       <div
  className={`max-w-[300px] break-words ${darkMode ? "text-white" : "text-black"}`}
>
  {operator.firstName} {operator.lastName}
</div>

                      </Link>
                    </td>

                    <td className="px-2 sm:px-3 py-2">{operator.createdAt}</td>
                    <td className="px-2 sm:px-3 py-2">{operator.createdBy}</td>
                    <td className="px-2 sm:px-3 py-2 text-center">{operator.enabled ? "Yes" : "No"}</td>
                    <td className="px-2 sm:px-3 py-2" style={{ display: window.innerWidth < 768 ? "none" : "table-cell" }}>
                      {operator.orgId}
                    </td>
                    <td className="px-2 sm:px-3 py-2 text-center" style={{ display: window.innerWidth < 768 ? "none" : "table-cell" }}>
                      ********
                    </td>
                    <td className="px-2 sm:px-3 py-2">{operator.phoneNumber}</td>
                    <td className="px-2 sm:px-3 py-2">{operator.email}</td>
                    <td className="px-2 sm:px-3 py-2">{operator.role} {operator.pesId}</td>
                    <td className="px-2 sm:px-3 py-2" style={{ display: window.innerWidth < 768 ? "none" : "table-cell" }}>
                      {operator.updatedAt}
                    </td>
                    <td className="px-2 sm:px-3 py-2" style={{ display: window.innerWidth < 768 ? "none" : "table-cell" }}>
                      {operator.createdAt}
                    </td>
                    <td className="px-2 sm:px-3 py-2 flex justify-center gap-3">
                      {["SUPER_ADMIN"].includes(role) && (
                        <>
                          <Link
                            to={`/dashboard/update/update-operators/${operator.userId}/${operator.firstName}`}
                            className="text-amber-400 hover:text-green-700"
                            title="Edit"
                          >
                            <FaEdit />
                          </Link>
                          <button
                            className="text-red-400 hover:text-red-600"
                            title="Delete"
                            onClick={() => handleDelete(operator.userId, operator.createdAt)}
                          >
                            <FaTrash />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="14" className="text-center py-6">
                    No operators found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4">
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          totalItems={totalElements}
          itemsPerPage={operatorPerPage}
        />
      </div>
    </section>
  );
};

export default OperatorsList;
