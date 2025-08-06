import React, { useContext, useEffect, useState } from 'react';
import { DarkModeContext } from '../../theme/DarkModeContext';
import { IoAddCircle } from 'react-icons/io5';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { FaEdit, FaTrash } from 'react-icons/fa';
import CsFilterModal from '../modal/CsFilterModel';
import { Link } from 'react-router-dom';
import Pagination from '../../components/Pagination';
import AddButton from '../../components/AddButton';
import { useDispatch, useSelector } from 'react-redux';
import { deleteTariff, fetchTariffsPaged } from '../../hooks/tariffActions';
import moment from 'moment';
import { toast } from "react-toastify";

const TariffList = () => {
    const { darkMode } = useContext(DarkModeContext);
    const [searchTerm, setSearchTerm] = useState("");
     const { userInfo } = useSelector((state) => state.user);
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilterModal, setShowFilterModal] = useState(false);
    const {tariffs}=useSelector((state)=>state.tariff);
    console.log(tariffs)
    const itemsPerPage = 5;



const dispatch = useDispatch();
useEffect(() => {
  dispatch(fetchTariffsPaged({ page: 0, size: 10 }));
}, []);


     const role = userInfo?.roles;
  const orgId = userInfo?.orgId?.split(",")[0];
  const locationId = userInfo?.locationId;

    const filteredTariffs = tariffs.filter((t) =>
        t.rateCard.toLowerCase().includes(searchTerm) || t.organisation.toLowerCase().includes(searchTerm)
    );

    const totalPages = Math.ceil(filteredTariffs.length / itemsPerPage);
    const indexOfLast = currentPage * itemsPerPage;
    const currentItems = filteredTariffs.slice(indexOfLast - itemsPerPage, indexOfLast);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value.toLowerCase());
        setCurrentPage(1);
    };



const handleDelete = async (tariffId) => {
  if (!window.confirm("Are you sure you want to delete this tariff?")) return;

  try {
    const result = await dispatch(deleteTariff(tariffId));

    if (deleteTariff.fulfilled.match(result)) {
      toast.success("Tariff deleted successfully");

      // Re-fetch the paged data (refresh list)
      dispatch(fetchTariffsPaged({ page: 0, size: 10 }));
    } else {
      throw new Error(result.payload || "Delete failed");
    }
  } catch (err) {
    toast.error(`Error: ${err.message}`);
  }
};


    return (
        <section
            className={`mx-auto p-4 shadow-lg transition-colors rounded-md ${darkMode ? "bg-blue-950 text-white" : "bg-white"
                }`}
        >
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div className="relative flex items-center gap-2">
                    <FiSearch className="absolute left-3 text-gray-400" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        placeholder="Search tariff by name or org..."
                          className={`w-full sm:w-64 pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
          darkMode
            ? "bg-blue-800 text-white placeholder-gray-400 border-gray-600"
            : "bg-white text-black placeholder-gray-500 border-gray-400 focus:border-green-500"
        }`}
                    />
                    <button
                        onClick={() => setShowFilterModal(true)}
                       className={`p-2 text-sm border rounded-md ${
          darkMode
            ? "border-gray-600 text-white hover:text-green-400"
            : "border-gray-400 text-gray-700 hover:text-green-600"
        }`}
                    >
                        <FiFilter size={16} />
                    </button>
                </div>

                 {["ADMIN", "SUPER_ADMIN"].includes(role) && (
            <AddButton to="/dashboard/tariff/add-tariff" label="New Tariff" />
          )}
            </div>

            {/* Modal */}
            {showFilterModal && (
                <div className="fixed inset-0 z-50 flex transition-transform duration-300">
                    <CsFilterModal setShowFilterModal={setShowFilterModal} />
                </div>
            )}
 
            {/* Table */}
            <div className="overflow-x-auto t-scrollbar">
                <table className="min-w-full text-sm border-collapse">
                    <thead
                        className={`uppercase text-[12px] font-semibold ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 text-green-700"
                            }`}
                    >
                        <tr>
                            {["#", "Name", "Organisation", "Rate Unit", "Created", "Updated", "Actions"].map((col, i) => (
                                <th key={i} className="px-4 py-2 text-left whitespace-nowrap">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {currentItems.length === 0 ? (
                            <tr>
                                <td colSpan="11" className="text-center py-6 text-gray-500">
                                    No Tariff found.
                                </td>
                            </tr>
                        ) : (
                        currentItems.map((tariff, idx) => (
                            <tr
                                key={tariff.id}
                                className={`border-b text-xs text-gray-500 ${darkMode ? "hover:bg-blue-800" : "hover:bg-green-50"
                                    }`}
                            >
                                <td className="px-4 py-2 text-green-600">{idx + 1 + (currentPage - 1) * itemsPerPage}</td>
                                <td className="px-4 py-2">
                                    <div className="flex items-center gap-2">
                                        {/* Avatar Circle with first letter */}
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${darkMode ? "bg-green-600 text-white" : "bg-green-200 text-green-800"
                                                }`}
                                        >
                                            {tariff.rateCard.charAt(0)}
                                        </div>

                                        {/* Name text */}
                                        <span className={`text-[12px] font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                                            {tariff.rateCard}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-4 py-2">{tariff.orgName}</td>
                                <td className="px-4 py-2">{tariff.rateUnit}</td>
                               
<td>{moment(tariff.createdAt).format("DD MMM YYYY")}</td>
<td>{moment(tariff.updatedAt || tariff.createdAt).format("DD MMM YYYY")}</td>

                                <td className="px-4 py-2">
                                    <div className="flex gap-3">
                                        <Link
                        to={`/dashboard/tariff/edit/${tariff.tariffId}`}
                        className="text-amber-400 hover:text-green-700"
                        title="Edit"
                      >
                        <FaEdit />
                        </Link>
                                        <button
  onClick={() => handleDelete(tariff.tariffId)}
  className="text-red-400 hover:text-red-600"
  title="Delete"
>
  <FaTrash />
</button>

                                    </div>
                                </td>
                            </tr>
                        )))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                totalItems={filteredTariffs.length}
                itemsPerPage={itemsPerPage}
            />
        </section>
    );
};

export default TariffList;
