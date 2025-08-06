import React, { useContext, useState } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { DarkModeContext } from "../theme/DarkModeContext";
import { transactions as initialTransection } from '../data/data';
import { Breadcrumb } from "flowbite-react";
import Pagination from "../components/Pagination";


const statusStyles = {
  Completed: "bg-green-100 text-green-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Failed: "bg-red-100 text-red-800",
  Coming: "bg-blue-100 text-blue-800",
};

const TransactionList = () => {
  const { darkMode } = useContext(DarkModeContext);
  const [transactions, setTransactions] = useState(initialTransection);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    }
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return tx.id.toString().includes(term) || tx.name.toLowerCase().includes(term);
  });

  // Pagination logic
  // const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const indexOfFirstUser = (currentPage - 1) * itemsPerPage;
  const indexOfLastUser = currentPage * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(indexOfFirstUser, indexOfLastUser);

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
          { label: "Transection List", to: "/dashboard/list" },
          { label: "All Transection" },
        ]}
      />

      <h2 className="text-3xl font-bold mb-6 text-start">Transaction History</h2>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by ID or Name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value.trimStart());
            setCurrentPage(1);
          }}
          className={`w-48 rounded-md px-4 py-2 border focus:outline-none focus:ring-2 text-xs ${
            darkMode
              ? "bg-blue-900 border-blue-700 focus:ring-blue-400 text-white"
              : "bg-white border-gray-300 focus:ring-blue-500 text-gray-900"
          }`}
          aria-label="Search transactions"
        />
      </div>

      {/* Transactions Table */}
      <div className={`overflow-x-auto rounded-0 shadow-sm  ${darkMode ? "bg-blue-950 text-white" : "bg-white"}`}>
        <table className="min-w-full border-collapse">
          <thead
            className={`sticky top-0 z-10 uppercase text-xs font-semibold ${
              darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 t-1"
            }`}
          >
            <tr>
              <th className="py-3 px-4 text-left">Info</th>
              <th className="py-3 px-4 text-left">Starter</th>
              <th className="py-3 px-4 text-left">Paid At</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions?.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  No transactions found.
                </td>
              </tr>
            ) : (
              paginatedTransactions?.map((tx) => (
                <tr
                  key={tx.id}
                  className={`border-b  text-xs ${
                    darkMode ? "border-blue-700 text-white"  : "border-green-200 text-black"
                  } last:border-b-0 hover:bg-gray-100 dark:hover:bg-blue-800`}
                >
                  <td className="py-3 px-4 flex items-center gap-3 whitespace-nowrap">
                    {tx.avatar ? (
                      <img
                        src={tx.avatar}
                        alt={`${tx.name} avatar`}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold"
                        title={tx.name}
                        aria-label={`Avatar for ${tx.name}`}
                      >
                        {tx.name?.[0]?.toUpperCase() || "?"}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-sm">{tx.name}</p>
                      <p className="text-xs text-gray-400">{tx.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">{tx.starter || "-"}</td>
                  <td className="py-3 px-4 whitespace-nowrap">{tx.paidAt}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        statusStyles[tx.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                      aria-label="Delete transaction"
                    >
                      <FaTrashAlt size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filteredTransactions.length > itemsPerPage && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          totalItems={filteredTransactions.length}
          itemsPerPage={itemsPerPage}
        />
      )}
    </div>
    </div>
  );
};

export default TransactionList;
