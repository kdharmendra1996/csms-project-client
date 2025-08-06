import React, { useContext, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { IoAddCircle } from "react-icons/io5";
import { FiSearch, FiFilter } from "react-icons/fi";
import { Link, Links } from "react-router-dom";

import Pagination from "../components/Pagination";
import LocFilterModal from "../pages/modal/LocFilterModel";
import { DarkModeContext } from "../theme/DarkModeContext";
import { useDispatch, useSelector } from "react-redux";
import AddButton from "../components/AddButton";
import { toast } from "react-toastify";
import { deleteLocation } from "../hooks/locationThunks";
import TopBarWithSearchFilterAdd from "../components/TopBarWithSearchFilterAdd";

const LocationList = ({ locs }) => {
  const { darkMode } = useContext(DarkModeContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const { userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  //const role = userInfo?.roles?.[0]?.replace("ROLE_", "").toLowerCase() || "";
  const role = userInfo?.roles;
 
  const locsPerPage = 5;

  const filteredLocs = locs.filter(
    (loc) =>
      loc.locationName?.toLowerCase().includes(searchTerm) ||
      loc.email?.toLowerCase().includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredLocs.length / locsPerPage);
  const indexOfLastLoc = currentPage * locsPerPage;
  const indexOfFirstLoc = indexOfLastLoc - locsPerPage;
  const currentlocs = filteredLocs.slice(indexOfFirstLoc, indexOfLastLoc);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-200 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Suspended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
    setCurrentPage(1);
  };

const handleDelete = async (pesId, locationId, orgId) => {
  const confirm = window.confirm("Are you sure you want to delete this location?");
  if (!confirm) return;

  try {
    await dispatch(deleteLocation({ pesId, orgId, locationId })).unwrap();
    toast.success("Location deleted successfully");
  } catch (err) {
    const message = typeof err === "string" ? err : err?.message || "Failed to delete location";
    toast.error(message);
  }
};

  return (
    <section
      className={`w-full mx-auto p-4  rounded-sm transition-colors 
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
  addButtonLabel="Add Location"
  addButtonTo="/dashboard/admin/new-location"
/>

        {/* Modal */}
        {showFilterModal && (
          <div className="fixed inset-0 z-50 flex">
            <LocFilterModal setShowFilterModal={setShowFilterModal} />
          </div>
        )} 

        {/* Table */}
        <div className="overflow-x-auto t-scrollbar">
          <div className="max-w-[920px] w-full">
            <table className="w-full border-collapse">
              <thead
              className={`sticky top-0 z-10 text-[12px] font-normal uppercase
                 ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
                }`}
            >
                <tr>
                  {[
                    "#",
                    "Location Name",
                    "Status",
                    "Organisation",
                    "ORG(%)",
                    "LCP(%)",
                    "Primary Contact",
                    "Phone Number",
                    "Short Code",
                    "City/State",
                    "Create Date",
                    "Update Date",
                    "Actions",
                  ].map((col, idx) => (
                    <th key={idx} className="px-4 py-2 whitespace-nowrap text-[11px]">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className={`text-[12px] ${darkMode ? "text-white" : "text-gray-800"}`}>
                {currentlocs.length === 0 ? (
                  <tr>
                    <td colSpan="13" className="text-center py-6 text-gray-500">
                      No records found.
                    </td>
                  </tr>
                ) : (
                  currentlocs.map((loc, index) => (
                    <tr
  key={index}
  className={`transition ${
    darkMode
      ? "hover:bg-blue-800 hover:text-green-300"
      : "hover:bg-green-50 hover:text-green-500"
  } border-b last:border-b-0`}
>

                      <td className="px-4 py-2 font-medium">
                        {indexOfFirstLoc + index + 1}
                      </td>
                      <td className="px-4 py-2 text-[12px] font-semibold flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-600 flex items-center justify-center flex-shrink-0">
                          <span className="font-medium uppercase t-1">
                            {loc.locationName?.slice(0, 2)}
                          </span>
                        </div>
                        <Link
                          to={`/dashboard/locations/${loc.locationId}/${loc.orgId}`}
                          className={`${darkMode ? "text-white" : "text-black"} break-words`}
                        >
                          {loc.locationName}
                          <div className="text-[9px] text-gray-600 font-normal capitalize">
                            {loc.type}
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(loc.status)}`}>
                          {loc.status}
                        </span>
                      </td>
                      <td className="px-4 py-2">{loc.organisation}</td>
                      <td className="px-4 py-2">{loc.orgPercentage}</td>
                      <td className="px-4 py-2">{loc.lcpPercentage}</td>
                      <td className="px-4 py-2">
                        <div className="text-gray-700 font-medium">{loc.personName}</div>
                        <div className="text-xs">{loc.email}</div>
                      </td>
                      <td className="px-4 py-2">{loc.phoneNumber}</td>
                      <td className="px-4 py-2">{loc.shortCode}</td>
                      <td className="px-4 py-2">
                        <div className="text-gray-700 font-medium">{loc.city}</div>
                        <div className="text-xs">{loc.state}</div>
                      </td>
                      <td className="px-4 py-2">{loc.createdDate}</td>
                      <td className="px-4 py-2">{loc.updatedDate}</td>
                      <td className="px-4 py-2 flex gap-2">
                       <td className="px-4 py-2 flex gap-2">
  {["ADMIN", "SUPER_ADMIN"].includes(role) && (
    <>
      <Link
        to={`/dashboard/locations/${loc.locationId}/${loc.locationName}`}
        className="text-amber-400 hover:text-green-700"
        title="Edit"
      >
        <FaEdit />
      </Link>

      <button
        className="text-red-400 hover:text-red-600"
        title="Delete"
        onClick={() => handleDelete(loc.pesId, loc.locationId, loc.orgId)}
      >
        <FaTrash />
      </button>
    </>
  )}
</td>




                      </td>
                    </tr>

                  ))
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
          totalItems={filteredLocs.length}
          itemsPerPage={locsPerPage}
        />
      </section>
    </section>
  );
};

export default LocationList;
