import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../components/Pagination";
import { DarkModeContext } from "../theme/DarkModeContext";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { FiFilter, FiSearch } from "react-icons/fi";
import AddButton from "../components/AddButton";
import CsFilterModal from "../pages/modal/CsFilterModel";
import { fetchChargersForLocation } from "../hooks/chargerThunkd";

const LocationCharge = ( locationId ) => {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const { chargers } = useSelector((state) => state.chargers);
  const { userInfo } = useSelector((state) => state.user);
  const role = userInfo?.roles;


  const itemsPerPage = 5;

  useEffect(() => {
    if (locationId) {
      dispatch(fetchChargersForLocation(locationId));
    }
  }, [dispatch, locationId]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const getStatusColor = (status) => {
    switch ((status || "").toLowerCase()) {
      case "online": return "bg-green-100 text-green-700 border border-green-300";
      case "offline": return "bg-red-100 text-red-700 border border-red-300";
      case "inactive": return "bg-yellow-100 text-yellow-700 border border-yellow-300";
      case "error": return "bg-red-200 text-red-800 border border-red-400";
      default: return "bg-gray-100 text-gray-700 border border-gray-300";
    }
  };


 const filteredPoints = chargers?.filter((item) => {
    const loc = item?.charger?.location?.toLowerCase() || "";
    const org = item?.charger?.organisation?.toLowerCase() || "";
    return loc.includes(searchTerm) || org.includes(searchTerm);
  });

  const totalPages = Math.ceil(filteredPoints?.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPoints?.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <section className={`mx-auto p-4 shadow-lg rounded-md transition-colors w-full ${darkMode ? "bg-blue-950 text-white" : "bg-white"}`}>
      <section className="max-w-7xl mx-auto py-4">

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <div className="relative flex items-center gap-2">
            <FiSearch className="absolute left-3 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by location or organisation..."
              className={`w-64 sm:max-w-xs pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
                darkMode ? "bg-blue-700 text-white placeholder-gray-300 border-gray-600" : "bg-white text-black border-gray-400 focus:border-green-500"
              }`}
            />
            <button
              onClick={() => setShowFilterModal(true)}
              className="p-2 border border-gray-400 text-gray-700 hover:text-green-600 rounded-md"
            >
              <FiFilter size={16} />
            </button>
          </div>

          {["ADMIN", "SUPER_ADMIN"].includes(role) && (
            <AddButton to="/dashboard/super/admin/add-charge-station" label="Add Charge" />
          )}
        </div>

        {/* Filter Modal */}
        {showFilterModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <CsFilterModal setShowFilterModal={setShowFilterModal} />
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto t-scrollbar">
          <div className="w-[900px]">
            <table className="w-full border-collapse text-xs">
              <thead className={`sticky top-0 z-10 uppercase text-[10px] font-semibold ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 text-gray-800"}`}>
                <tr>
                  {[
                    "#", "Charge Point", "Status", "Organisation", "Location", "City / State",
                    "Registration", "Connectors", "Model", "Offline Since", "Created At", "Updated At", "Status Updated", "Actions"
                  ].map((col, idx) => (
                    <th key={idx} className="px-4 py-2 whitespace-nowrap">{col}</th>
                  ))}
                </tr>
              </thead>

              <tbody className={darkMode ? "text-white" : "text-gray-800"}>
                {currentItems?.length > 0 ? (
                  currentItems?.map((charger, index) => {

                    return (
                      <tr key={index} className={`border-b transition duration-200 ${darkMode ? "hover:bg-blue-800" : "hover:bg-green-50 hover:text-green-600"}`}>
                        <td className="px-4 py-2">{indexOfFirstItem + index + 1}</td>
                        <td className="px-4 py-2 font-medium">
                          <Link to={`/dashboard/charging/${charger?.chargeId}/loc/${charger?.locationId}`} className="hover:underline">
                            {charger?.chargePoint}
                            <p className="text-[8px] text-gray-400 font-mono">{charger?.chargerId}</p>
                          </Link>
                        </td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-1 rounded-full ${getStatusColor(charger?.status)}`}>
                            {charger?.status || "N/A"}
                          </span>
                        </td>
                        <td className="px-4 py-2">{charger?.organisation}</td>
                        <td className="px-4 py-2">
                          <Link to={`/dashboard/location/${charger?.location}`} className={`block ${darkMode ? "text-white" : "text-black"} hover:underline`}>
                            {charger?.locationName}
                          </Link>
                          <div className="text-xs text-gray-400">{charger?.type}</div>
                        </td>
                        <td className="px-4 py-2">
                          <div>{charger?.city}</div>
                          <div className="text-gray-400 text-[10px]">{charger?.state}</div>
                        </td>
                        <td className="px-4 py-2">
                           <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                        charger?.registrationStatus === "Active"
                          ? "bg-green-100 text-green-700"
                          : charger?.registrationStatus === "Inactive"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-200 text-gray-700"
                      }`}>
                        {charger.registrationStatus || "N/A"}
                      </span>
                        </td>
                        <td className="px-4 py-2">
                           <div className="flex flex-wrap gap-1">
                        {Array.from({ length: parseInt(charger.connectorCount || 0) }).map((_, idx) => (
                          <span
                            key={idx}
                            className="w-5 h-5 bg-green-500 text-white text-[10px] rounded-l-3xl flex items-center justify-center font-bold"
                            title={`Connector ${idx + 1}`}
                          >
                            {idx + 1}
                          </span>
                        ))}
                        {!charger.connectorCount && (
                          <span className="text-xs text-gray-400">N/A</span>
                        )}
                        </div>
                        </td>
                        <td className="px-4 py-2">{charger?.chargeModel}</td>
                        <td className="px-4 py-2">{charger?.offlineSince || "-"}</td>
                        <td className="px-4 py-2">{charger?.creationDate}</td>
                        <td className="px-4 py-2">{charger?.updationDate}</td>
                        <td className="px-4 py-2">{charger?.statusUpdationDate}</td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-3">
                            <button className="text-amber-400 hover:text-green-700" title="Edit"><FaEdit /></button>
                            <button className="text-red-400 hover:text-red-600" title="Delete"><FaTrash /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="14" className="text-center py-6 text-gray-500">No charge points found.</td>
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
      </section>
    </section>
  );
};

export default LocationCharge;
