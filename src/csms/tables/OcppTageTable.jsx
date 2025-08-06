import React, { useState, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiTrash2 } from "react-icons/fi";
import { DarkModeContext } from '../../theme/DarkModeContext';
import AddModalButton from '../../components/AddModalButton';
import Pagination from '../../components/Pagination';
import OcppAddModal from '../OcppAddModal';
import OverviewFilter from './OverviewFilter';
import { deleteOcppTag } from '../../hooks/csms/thunk/ocppTagThunk';
import { Link } from 'react-router-dom';

const OcppTageTable = () => {
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const role = userInfo?.jwtRoles?.[0] || "USER";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [overviewData, setOverviewData] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [filteredPoints, setFilteredPoints] = useState([]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredPoints(overviewData);
    } else {
      const filtered = overviewData.filter((item) =>
        item.idTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.parentIdTag?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPoints(filtered);
    }
  }, [searchTerm, overviewData]);

  const totalPages = Math.ceil(filteredPoints.length / itemsPerPage);
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
  const indexOfLastItem = indexOfFirstItem + itemsPerPage;
  const currentItems = filteredPoints.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => setCurrentPage(page);
  const handleSearchChange = (e) => {
    setCurrentPage(1);
    setSearchTerm(e.target.value);
  };

const handleDelete = async (idTag) => {
  if (window.confirm(`Are you sure you want to delete tag "${idTag}"?`)) {
    try {
      const res = await dispatch(deleteOcppTag(idTag)).unwrap(); 
      toast.success(`Tag "${idTag}" deleted successfully.`);
      setOverviewData(prev => prev.filter(item => item.idTag !== idTag));
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(`Failed to delete tag "${idTag}".`);
    }
  }
};


  return (
    <section className={`mx-auto p-4 shadow-lg rounded-md transition-colors w-full ${darkMode ? "bg-blue-950 text-white" : "bg-white"}`}>
      <section className="max-w-7xl mx-auto py-4">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by ID or Parent ID"
              className={`p-2 border rounded-md w-full sm:w-64 ${darkMode ? "bg-blue-900 text-white border-gray-600" : "bg-white text-black border-gray-300"}`}
            /> */}
            <OverviewFilter setOverviewData={setOverviewData} />
          </div>

          {["ADMIN", "SUPER_ADMIN"].includes(role) && (
            <AddModalButton onClick={() => setIsModalOpen(true)} label="ADD TAG ID" />
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <div className="min-w-[1000px]">
            <table className="w-full border-collapse text-sm">
              <thead className={`sticky top-0 z-10 uppercase text-[10px] font-semibold ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 text-green-600"}`}>
                <tr>
                  <th className="px-4 py-2 text-left">ID Tag</th>
                  <th className="px-4 py-2 text-left">Parent ID Tag</th>
                  <th className="px-4 py-2 text-left">Expire Date/Time</th>
                  <th className="px-4 py-2 text-center">In Transaction</th>
                  <th className="px-4 py-2 text-center">Status</th>
                  <th className="px-4 py-2 text-center">Action</th>
                </tr>
              </thead>

              <tbody className={darkMode ? "text-white" : "text-gray-800"}>
                {currentItems.length > 0 ? (
                  currentItems.map((point, index) => (
                    <tr key={index} className={`border-b transition duration-200 text-xs ${darkMode ? "hover:bg-blue-800" : "hover:bg-green-50"}`}>
                      <td className="px-4 py-2 font-semibold">
                        <Link to={`ocpp/${point.idTag}`}>{point.idTag}</Link>
                      </td>
                      <td className="px-4 py-2">{point.parentIdTag || "-"}</td>
                      <td className="px-4 py-2">
  {(() => {
    const expiryTimestamp = Number(point.expiryDate);

    // If expiry is null, undefined, or not a number — show N/A
    if (!expiryTimestamp || isNaN(expiryTimestamp)) return "N/A";

    const expiry = new Date(expiryTimestamp);

    // If the date is invalid (e.g., NaN)
    if (isNaN(expiry.getTime())) return "Invalid Date";

    // Format to readable string
    return expiry.toLocaleString("en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  })()}
</td>

                      <td className="px-4 py-2 text-center">{point.inTransaction ? "true" : "false"}</td>
                      <td className="px-4 py-2 text-center">{point.blocked ? "true" : "false"}</td>
                      <td className="px-4 py-2 text-center">
                        <button
                          onClick={() => handleDelete(point.idTag)}
                          className="text-red-500 hover:text-red-700 transition duration-150"
                          title="Delete"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-6 text-gray-500">
                      No ID Tags found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          totalItems={filteredPoints.length}
          itemsPerPage={itemsPerPage}
        />

        {/* Add Modal */}
        <OcppAddModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </section>
    </section>
  );
};

export default OcppTageTable;
