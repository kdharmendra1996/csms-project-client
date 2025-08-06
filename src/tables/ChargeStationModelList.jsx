import React, { useContext, useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DarkModeContext } from '../theme/DarkModeContext';
import { FiFilter, FiSearch } from 'react-icons/fi';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';

import Pagination from '../components/Pagination';
import AddModalButton from '../components/AddModalButton';
import AddChargeStationModal from '../layouts/admin/charger/AddChargeStationModal';
import UpdateChargeStationModel from '../layouts/admin/charger/UpdateChargeStationModel';
import { deleteChargeModel, fetchChargeModelsByAdminId, fetchChargeModelsByPesId, fetchChargeStationModelsPaged } from '../hooks/chargeStationModelSlice';
import useFetchChargeModelStation from '../services/useFetchChargeModelStation';

const ChargeStationModelList = () => {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userInfo } = useSelector((state) => state.user);
  const role = userInfo?.roles;
  const { models: csm, loading, error } = useSelector((state) => state.chargeStationModel);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState(null);
  const [models, setModels] = useState(csm);


const itemsPerPage = 10;

 useFetchChargeModelStation({ userInfo, pageNumber: 0, pageSize: 10 });;


  useEffect(() => {
    setModels(csm);
  }, [csm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const filteredItems = useMemo(() => {
    return models.filter((item) =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brandName?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, models]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const currentItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const updateHandle = (pesId, modelId, createdAt) => {
    setSelectedModel({ pesId, modelId, createdAt });
    setUpdateModalOpen(true);
  };


  const handleDelete = async (createdAt, modelId) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this Model?");
  if (!confirmDelete) return;

  try {
    await dispatch(deleteChargeModel({ modelId, createdAt })).unwrap();
    // No need to toast here, it's handled in the thun
  } catch (err) {
    const message = typeof err === "string" ? err : err?.message || "Failed to delete location";
    toast.error(message);
  }
};



  return (
    <section className={`mx-auto p-4 rounded-md shadow-lg transition-colors w-full ${darkMode ? 'bg-blue-950 text-white' : 'bg-white'}`}>
      <section className="max-w-7xl mx-auto py-4">
        {/* Search & Add */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
          <div className="relative flex items-center gap-2">
            <FiSearch className="absolute left-3 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by name or brand..."
                className={`w-full sm:w-64 pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
          darkMode
            ? "bg-blue-800 text-white placeholder-gray-400 border-gray-600"
            : "bg-white text-black placeholder-gray-500 border-gray-400 focus:border-green-500"
        }`}
            />
            <button
              title="Filter"
               className={`p-2 text-sm border rounded-md ${
          darkMode
            ? "border-gray-600 text-white hover:text-green-400"
            : "border-gray-400 text-gray-700 hover:text-green-600"
        }`}
            >
              <FiFilter size={16} />
            </button>
          </div>

          {['ADMIN', 'SUPER_ADMIN'].includes(role) && (
            <AddModalButton onClick={() => setIsModalOpen(true)} label="New Charge Station Model" />
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto t-scrollbar">
          <div className="max-w-[920px] w-full">
            <table className="min-w-[1200px] w-full border-collapse text-xs">
              <thead
                className={`sticky top-0 z-10 uppercase text-[10px] font-semibold ${
                  darkMode ? 'bg-blue-900 text-gray-300' : 'bg-green-100 t-1'
                }`}
              >
                <tr>
                  <th className="px-4 py-2">Unique Code</th>
                  <th className="px-4 py-2">Brand</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Connectors</th>
                  <th className="px-4 py-2">Power (kW)</th>
                  <th className="px-4 py-2">Series</th>
                  <th className="px-4 py-2">Connector</th>
                  <th className="px-4 py-2">Input Supply</th>
                  <th className="px-4 py-2">Rating</th>
                  <th className="px-4 py-2">IP Rating</th>
                  <th className="px-4 py-2">Connectivity</th>
                  <th className="px-4 py-2">Cable</th>
                  <th className="px-4 py-2">Authorization</th>
                  <th className="px-4 py-2">Protection</th>
                  <th className="px-4 py-2">Suitable EV(s)</th>
                  <th className="px-4 py-2">Sockets</th>
                  <th className="px-4 py-2">Guns</th>
                  <th className="px-4 py-2">Created At</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody className={darkMode ? 'text-white' : 'text-gray-800'}>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan={19} className="text-center py-8 text-gray-500">
                      No records found.
                    </td>
                  </tr>
                ) : (
                  currentItems.map((model, idx) => (
                    <tr
                      key={model.uniqueCode + idx}
                      className={`border-b transition duration-200 ${
                        darkMode ? 'hover:bg-blue-800' : 'hover:bg-green-50 hover:text-green-600'
                      }`}
                    >
                      <td className="px-4 py-2">{model.uniqueCode}</td>
                      <td className="px-4 py-2">{model.brandName}</td>
                      <td className="px-4 py-2">{model.name}</td>
                      <td className="px-4 py-2 text-center">{model.connectorCount}</td>
                      <td className="px-4 py-2 text-center">{model.powerKW}</td>
                      <td className="px-4 py-2">{model.series}</td>
                      <td className="px-4 py-2">{model.connectorType}</td>
                      <td className="px-4 py-2">{model.inputSupply}</td>
                      <td className="px-4 py-2">{model.chargeRating}</td>
                      <td className="px-4 py-2">{model.ipRating}</td>
                      <td className="px-4 py-2">{model.connectivity}</td>
                      <td className="px-4 py-2">{model.cableLength}</td>
                      <td className="px-4 py-2">{model.authorization}</td>
                      <td className="px-4 py-2">{model.protection}</td>
                      {/* <td className="px-4 py-2 font-semibold">
  {model.suitableEVs?.join(", ") || "N/A"}
</td> */}

                     <td className="px-4 py-2">
                      
  <div className="flex flex-wrap gap-1">
    {model.suitableEVs?.length > 0 ? (
      model.suitableEVs.map((ev, index) => (
        <span
          key={index}
          className="bg-green-100 text-green-800 text-[8px] font-semibold px-2.5 py-0.5 rounded-full border border-green-300"
        >
          {ev}
        </span>
      ))
    ) : (
      <span className="text-gray-400 text-sm">N/A</span>
    )}
  </div>
</td>

                      <td className="px-4 py-2 text-center">{model.sockets}</td>
                      <td className="px-4 py-2 text-center">{model.guns}</td>
                      <td className="px-4 py-2">{model.createdAt}</td>
                      <td className="px-4 py-2 flex gap-2">
                        {['ADMIN', 'SUPER_ADMIN'].includes(role) && (
                          <>
                            <button
                              onClick={() =>
                                updateHandle(model?.pesId, model?.modelId, model?.createdAt)
                              }
                              className="text-amber-400 hover:text-green-700"
                              title="Edit"
                            >
                              <FaEdit />
                            </button>

                            <button
                              onClick={() => handleDelete(model.modelId, model.createdAt)}
                              className="text-red-400 hover:text-red-600"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </>
                        )}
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
          onPageChange={setCurrentPage}
          totalItems={filteredItems.length}
          itemsPerPage={itemsPerPage}
        />

        {/* Modals */}
        <AddChargeStationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        <UpdateChargeStationModel
          isOpen={updateModalOpen}
          onClose={() => setUpdateModalOpen(false)}
          modelData={selectedModel}
        />
      </section>
    </section>
  );
};

export default ChargeStationModelList;
