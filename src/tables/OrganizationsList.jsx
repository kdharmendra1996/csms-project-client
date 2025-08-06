import React, { useContext, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { FiSearch, FiFilter } from "react-icons/fi";
import { IoAddCircle } from "react-icons/io5";
import { Link } from "react-router-dom";

import Pagination from "../components/Pagination";
import { DarkModeContext } from "../theme/DarkModeContext";
import OrgFilterModal from "../pages/modal/OrgFilterModal";
import AddButton from "../components/AddButton";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { deleteOrganizationByAdmin, deleteOrganizationBySuperAdmin } from "../hooks/organizationThunks";
import TopBarWithSearchFilterAdd from "../components/TopBarWithSearchFilterAdd";


const OrganizationList = ({ orgs, totalPages, totalElements, onPageChange }) => {

  const { userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();




  const { darkMode } = useContext(DarkModeContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [showFilterModal, setShowFilterModal] = useState(false);

  const orgPerPage = 10; // This should match with backend `size` param

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
    setCurrentPage(1); // Reset to first page on search
  };


  const filteredOrgs = orgs?.filter(
    (org) =>
      org.orgName?.toLowerCase().includes(searchTerm) ||
      org.email?.toLowerCase().includes(searchTerm)
  );

  const indexOfFirstOrg = (currentPage - 1) * orgPerPage;
  const indexOfLastOrg = indexOfFirstOrg + orgPerPage;
  const currentOrg = filteredOrgs?.slice(indexOfFirstOrg, indexOfLastOrg);

 const role = userInfo?.jwtRoles?.[0]; // FIX: read from jwtRoles if needed

// ..

const handlePageChange = (pageNumber) => {
  setCurrentPage(pageNumber);
  onPageChange(pageNumber - 1); // FIX: use correct prop
};

// ...
const handleDelete = async (orgId, createdDate, pesId) => {
  const confirm = window.confirm("Are you sure you want to delete this organization?");
  if (!confirm) return;

  if (!userInfo?.pesId && role === "SUPER_ADMIN") {
    toast.error("User PES ID is missing. Cannot delete organization.");
    return;
  }

  try {
    if (role === "SUPER_ADMIN") {
      await dispatch(
        deleteOrganizationBySuperAdmin({ orgId, createdDate, pesId: userInfo.pesId })
      ).unwrap();
    } else {
      await dispatch(
        deleteOrganizationByAdmin({
          orgId,
          createdDate,
          pesId,
          createdBy: userInfo?.userId
        })
      ).unwrap();
    }
    toast.success("Organization deleted successfully");
  } catch (err) {
    const message = typeof err === "string" ? err : err?.message || "Failed to delete organization";
    toast.error(message);
  }
};



  return (
    <section
      className={`w-full mx-auto p-4 rounded-sm transition-colors 
        ${  darkMode ? "bg-blue-950 text-white" : "bg-white t-1"
        }`}
    >
    <TopBarWithSearchFilterAdd
  searchTerm={searchTerm}
  onSearchChange={handleSearchChange}
  onFilterClick={() => setShowFilterModal(true)}
  showFilter={true}
  allowedRoles={["ADMIN", "SUPER_ADMIN"]}
  currentRole={role}
  addButtonLabel="Add Organisation"
  addButtonTo="/dashboard/admin/organisation/new-organisation"
/>

      {/* Filter Modal Slide-in */}
      <div
        className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${showFilterModal ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <OrgFilterModal setShowFilterModal={setShowFilterModal} />
      </div>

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
                  "Full Name",
                  "Primary Contact",
                  "Phone Number",
                  "Type",
                  "Status",
                  "Unique Short name",
                  "Unique Short Code",
                  "City/State",
                  "Create Date",
                  "Update Date",
                  "Actions",
                ].map((col, idx) => (
                  <th key={idx} className="px-4 py-3 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
          <tbody className={`text-[12px] ${darkMode ? "text-white" : "text-gray-800"}`}>
               {currentOrg.length === 0 ? (
                  <tr>
                    <td colSpan="13" className="text-center py-6 text-gray-500">
                      No records found.
                    </td>
                  </tr>
                ) : (
              currentOrg?.map((org, index) => (
               <tr
  key={index}
  className={`transition ${
    darkMode
      ? "hover:bg-blue-800 hover:text-green-300"
      : "hover:bg-green-50 hover:text-green-500"
  } border-b last:border-b-0`}
>

                  <td className="px-4 py-2 font-medium t-1">{indexOfFirstOrg + index + 1}</td>

                  <td className="px-4 py-2 text-[12px] font-semibold flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-600 flex items-center justify-center flex-shrink-0">
                      <span className="font-medium t-1 dark:text-gray-300 uppercase">
                        {org.orgName?.slice(0, 2)}
                      </span>
                    </div>
                    <Link
                      to={`/dashboard/organisations/${org.orgId}/${org.orgName}`}
                      
                      className={`hover:underline break-words ${darkMode ? "text-white" : "text-black"} break-words`}
                    >
                      {org.orgName}
                    </Link>
                  </td>

                  <td className="px-4 py-2">
                    <div className="text-gray-700 font-medium">{org.contactPerson}</div>
                    <div className="text-xs">{org.email}</div>
                  </td>

                  <td className="px-4 py-2">{org.phoneNumber}</td>
                  <td className="px-4 py-2">{org.orgType}</td>
                  <td className="px-4 py-2">{org.status}</td>
                  <td className="px-4 py-2">{org.orgUniqueShortName}</td>
                  <td className="px-4 py-2">{org.orgShortCode}</td>
                  <td className="px-4 py-2">
                    <div className="text-gray-700 font-medium">{org.city}</div>
                    <div className="text-xs">{org.state}</div>
                  </td>
                  <td className="px-4 py-2">{org.createdDate}</td>
                  <td className="px-4 py-2">{org.updatedDate}</td>
                  <td className="px-4 py-2">
                    <div className="flex items-center space-x-2">
                      {["ADMIN", "SUPER_ADMIN"].includes(role) && (
                        <>
                          <Link
                            to={`/dashboard/organisations/${org.orgId}/${org.orgName}`}
                            className="text-amber-400 hover:text-green-700"
                            title="Edit"
                          >
                            <FaEdit />
                          </Link>
                          <button
                            className="text-red-400 hover:text-red-600"
                            title="Delete"
                            onClick={() => handleDelete(org.orgId,org.createdDate,org.pesId)}
                          >
                            <FaTrash />
                          </button>
                        </>
                      )}
                    </div>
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
        totalItems={totalElements}
        itemsPerPage={orgPerPage}
      />
    </section>
  );
};

export default OrganizationList;
