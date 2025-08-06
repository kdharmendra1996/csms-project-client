import React, { useContext, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { FiSearch, FiFilter } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import Pagination from "../components/Pagination";
import AddButton from "../components/AddButton";
import CsFilterModal from "../pages/modal/CsFilterModel";
import { DarkModeContext } from "../theme/DarkModeContext";
import useFetchChargeStation from "../services/useFetchChargeStation";
import { deleteChargerBundle } from "../hooks/chargerThunkd";
import TopBarWithSearchFilterAdd from "../components/TopBarWithSearchFilterAdd";


const ChargePointsList = () => {
  const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const { pagedChargers } = useSelector((state) => state.chargers);

  const chargePoints = pagedChargers?.content || [];
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [localPoints, setLocalPoints] = useState([]);

  const role = userInfo?.roles;
  const orgId = userInfo?.orgId?.split(",")[0];
  const locationId = userInfo?.locationId;

  const itemsPerPage = 5;

  useFetchChargeStation({
    userInfo,
    pageNumber: currentPage - 1,
    pageSize: itemsPerPage,
    orgId,
    locationId,
  });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= Math.ceil(pagedChargers?.totalElements / itemsPerPage)) {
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

  const handleDelete = async (locationId,chargeBoxId) => {
    if (!window.confirm("Are you sure you want to delete this charger?")) return;

    try {
      setDeletingId(chargeBoxId);
      await dispatch(deleteChargerBundle(locationId, chargeBoxId));

      setLocalPoints((prev) => prev.filter((item) => item.charger.chargeBoxId !== chargeBoxId));
      toast.success("Charger deleted successfully!");
    } catch {
      toast.error("Failed to delete charger");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredPoints = chargePoints.filter((point) =>
    (point?.location || "").toLowerCase().includes(searchTerm) ||
    (point?.organisation || "").toLowerCase().includes(searchTerm)
  );

  const totalPages = Math.ceil(pagedChargers?.totalElements / itemsPerPage);
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
  const indexOfLastItem = indexOfFirstItem + itemsPerPage;
  const currentItems = filteredPoints.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <section
      className={`w-full mx-auto p-4 rounded-sm transition-colors 
        ${  darkMode ? "bg-blue-950 text-white" : "bg-white t-1"
        }`}
    >
      <section className="max-w-7xl mx-auto py-4">
       

          <TopBarWithSearchFilterAdd
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onFilterClick={() => setShowFilterModal(true)}
          showFilter={true}
          allowedRoles={["ADMIN", "SUPER_ADMIN"]}
          currentRole={role}
          addButtonLabel="Add"
          addButtonTo="/dashboard/super/admin/add-charge-station"
        />

        {showFilterModal && (
          <div className="fixed inset-0 z-50 flex transition-transform duration-300">
            <CsFilterModal setShowFilterModal={setShowFilterModal} />
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <div className="max-w-[920px] w-full">
            <table className="min-w-[1000px] w-full border-collapse text-xs">
              <thead
              className={`sticky top-0 z-10 text-[12px] font-normal uppercase
                 ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
                }`}
            >
                <tr>
                  {[
                    "#", "Charge Point", "Status", "Organisation", "Location",
                    "City / State", "Registration", "Connectors", "Model",
                    "Offline Since", "Created At", "Updated At", "Status Updated", "Actions"
                  ].map((col, idx) => (
                    <th key={idx} className="px-4 py-2 whitespace-nowrap">{col}</th>
                  ))}
                </tr>
              </thead>

              <tbody className={`text-[12px] ${darkMode ? "text-white" : "text-gray-800"}`}>
                {currentItems.length > 0 ? currentItems.map((point, index) => (
              <tr
  key={index}
  className={`transition ${
    darkMode
      ? "hover:bg-blue-800 hover:text-green-300"
      : "hover:bg-green-50 hover:text-green-500"
  } border-b last:border-b-0`}
>

                    <td className="px-4 py-2">{indexOfFirstItem + index + 1}</td>
                    <td className="px-4 py-2 font-medium">
                      <Link to={`/dashboard/charging/${point.chargeBoxId}/loc/${point.locationId}`} className="hover:underline">
                        {point.chargePoint}
                        <p className="text-[8px] text-gray-400 font-mono">{point.chargeBoxId}</p>
                      </Link>
                    </td>
                    <td className="px-4 py-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(point.status)}`}>
                        {point.status || "Unknown"}
                      </span>
                    </td>
                    <td className="px-4 py-2">{point.organisation}</td>
                    <td className="px-4 py-2">
                      <Link to={`/dashboard/location/${point.location}`} className={`block hover:underline ${darkMode ? "text-white" : "text-black"}`}>
                        {point.locationName}
                      </Link>
                      <div className="text-xs text-gray-400">{point.type}</div>
                    </td>
                    <td className="px-4 py-2">
                      <div>{point.city}</div>
                      <div className="text-gray-400 text-[10px]">{point.state}</div>
                    </td>
                    <td className="px-4 py-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                        point.registrationStatus === "Active"
                          ? "bg-green-100 text-green-700"
                          : point.registrationStatus === "Inactive"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-200 text-gray-700"
                      }`}>
                        {point.registrationStatus || "N/A"}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex flex-wrap gap-1">
                        {Array.from({ length: parseInt(point.connectorCount || 0) }).map((_, idx) => (
                          <span
                            key={idx}
                            className="w-5 h-5 bg-green-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold"
                            title={`Connector ${idx + 1}`}
                          >
                            {idx + 1}
                          </span>
                        ))}
                        {!point.connectorCount && (
                          <span className="text-xs text-gray-400">N/A</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-2">{point.chargeModel}</td>
                    <td className="px-4 py-2">{point.offlineSince || "-"}</td>
                    <td className="px-4 py-2">{point.activationDate}</td>
                    <td className="px-4 py-2">{point.updationDate}</td>
                    <td className="px-4 py-2">{point.statusUpdationDate}</td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-3">
                        <button className="text-amber-400 hover:text-green-700" title="Edit">
                          <FaEdit />
                        </button>
                       
{role === "SUPER_ADMIN" && (
  <button
  onClick={() => handleDelete(point.locationId, point.chargeBoxId)}
    className="text-red-400 hover:text-red-600"
    title="Delete"
    disabled={deletingId === point.chargeBoxId}
  >
    {deletingId === point.chargeBoxId ? (
      <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
    ) : (
      <FaTrash />
    )}
  </button>
)}
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="14" className="text-center py-6 text-gray-500">
                      No charge points found.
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
          totalItems={pagedChargers?.totalElements}
          itemsPerPage={itemsPerPage}
        />
      </section>
    </section>
  );
};

export default ChargePointsList;
