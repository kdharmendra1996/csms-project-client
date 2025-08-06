import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiFilter } from "react-icons/fi";
import { IoAddCircle } from "react-icons/io5";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { DarkModeContext } from "../theme/DarkModeContext";
import Pagination from "../components/Pagination";
import { deleteMember, fetchMemberOverview } from "../hooks/csms/thunk/memberThunks";
import UpdateMemberModal from "../csms/UpdateMemberModal";
import TopBarWithSearchFilterAdd from "../components/TopBarWithSearchFilterAdd";

const MemberList = () => {
  const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
    const { userInfo } = useSelector((state) => state.user);
const role = userInfo?.roles;
 
  const itemsPerPage = 10;
  const { members } = useSelector((state) => state.members);
  const {tagsid } = useSelector((state) => state.ocppTagId);
  useEffect(() => {
    dispatch(fetchMemberOverview());
  }, [dispatch]);

  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const currentItems = filteredMembers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handlePageChange = (page) => setCurrentPage(page);

  const handleDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      dispatch(deleteMember(userId));
    }
  };

  const handleEditClick = (member) => {
    setSelectedMember(member);
    // Navigate to edit page or open modal if needed
  };

  return (
    <section
      className={`mx-auto p-4 rounded-md shadow-lg transition-colors w-full ${
        darkMode ? "bg-blue-950 text-white" : "bg-white"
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
          addButtonTo="/dashboard/admin/new-member"
        />

        {/* Table */}
        <div className="overflow-x-auto">
          <div className="min-w-[900px] w-full">
            <table className="w-full border-collapse text-xs">
              <thead
                className={`sticky top-0 z-10 uppercase text-[11px] font-semibold ${
                  darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 t-1"
                }`}
              >
                <tr>
                  <th className="px-4 py-2">#</th>
                  <th className="px-4 py-2">Member</th>
                  <th className="px-4 py-2">Mobile</th>
                  <th className="px-4 py-2">Id tag</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Created At</th>
                  <th className="px-4 py-2">Updated At</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>

              <tbody className={darkMode ? "text-white" : "text-gray-800"}>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-gray-500">
                      No records found.
                    </td>
                  </tr>
                ) : (
                  currentItems.map((member, index) => (
                    <tr
  key={index}
  className={`transition ${
    darkMode
      ? "hover:bg-blue-800 hover:text-green-300"
      : "hover:bg-green-50 hover:text-green-500"
  } border-b last:border-b-0`}
>

                      <td className="px-4 py-2">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>
                      <td className="px-4 py-2 font-semibold">
                        <Link to={`users/${member.userId}`}>{member.name}</Link>
                      </td>
                      <td className="px-4 py-2 text-center">
                        {member.phone || "-"}
                      </td>
                      <td className="px-4 py-2 text-center">{member.idTag}</td>
                      <td className="px-4 py-2 text-center">{member.email}</td>
                      <td className="px-4 py-2 text-center">{member.createdAt}</td>
                      <td className="px-4 py-2 text-center">{member.updatedAt}</td>
                      <td className="px-4 py-2 text-center">
                        <div className="flex items-center justify-center gap-3">
                          {/* <button
                            className="text-amber-400 hover:text-green-700"
                            title="Edit"
                            onClick={() => handleEditClick(member)}
                          >
                            <FaEdit />
                          </button> */}
                          <button
                            className="text-red-400 hover:text-red-600"
                            title="Delete"
                            onClick={() => handleDelete(member.userId || member.id)}
                          >
                            <FaTrash />
                          </button>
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
          totalItems={filteredMembers.length}
          itemsPerPage={itemsPerPage}
        />

        <UpdateMemberModal
  isOpen={!!selectedMember}
  onClose={() => setSelectedMember(null)}
  member={selectedMember}
/>

      </section>
    </section>
  );
};

export default MemberList;
