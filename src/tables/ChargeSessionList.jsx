import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiFilter } from "react-icons/fi";
import { IoAddCircle, IoChevronDownSharp, IoChevronUp } from "react-icons/io5";
import { FaEdit, FaTrash } from "react-icons/fa";
import { MdBatteryChargingFull } from "react-icons/md";
import { DarkModeContext } from "../theme/DarkModeContext";
import Pagination from "../components/Pagination";
import RateTable from "./RateTable";

const ChargeSessionList = () => {
  const { darkMode } = useContext(DarkModeContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState(new Set());

  const itemsPerPage = 10;

  const [points, setPoints] = useState([
    {
      transectionId: 123344,
      status: "Finished",
      organisation: "MI Rustle Court Apartment",
      chargePoint: "igv-up32-02-002",
      locationType: "Restricted",
      connector: "Connector 1",
      modelType: "PES-T2-7KW-1G",
      consumption: 45.6,
      amountWithTaxes: 12.34,
      duration: "5h 47m",
      stopReason: "User Stop",
      cutOffAmount: 0,
      startedAt: "2025-06-05 08:00",
      sessionEndAt: "2025-06-05 09:30",
      updatedDate: "2025-06-05 09:40",
      rateDetails: [
        { label: "Rate Type", value: "Standard" },
        { label: "Rate per kWh", value: "$0.20" },
        { label: "Discount", value: "10%" },
      ],
    },
    {
      transectionId: 123335,
      status: "Finished",
      organisation: "Eldeco Elegance RWA",
      chargePoint: "igv-up32-02-003",
      locationType: "Public",
      connector: "Connector 1",
      modelType: "PES-T2-7KW-1G",
      consumption: 45.6,
      amountWithTaxes: 12.34,
      duration: "5h 47m",
      stopReason: "User Stop",
      cutOffAmount: 0,
      startedAt: "2025-06-05 08:00",
      sessionEndAt: "2025-06-05 09:30",
      updatedDate: "2025-06-05 09:40",
      rateDetails: [],
    },
  ]);

  const filteredPoints = points.filter(
    (p) =>
      p.organisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.chargePoint.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPoints.length / itemsPerPage);
  const currentItems = filteredPoints.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handlePageChange = (page) => setCurrentPage(page);

  const toggleRow = (transectionId) => {
    const updatedRows = new Set(expandedRows);
    updatedRows.has(transectionId)
      ? updatedRows.delete(transectionId)
      : updatedRows.add(transectionId);
    setExpandedRows(updatedRows);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "finished":
        return "bg-green-200 text-green-800";
      case "inactive":
        return "bg-yellow-200 text-yellow-800";
      case "error":
        return "bg-red-200 text-red-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <section
      className={`mx-auto p-4 rounded-md shadow-lg transition-colors w-full ${
        darkMode ? "bg-blue-950 text-white" : "bg-white"
      }`}
    >
      <section className="max-w-7xl mx-auto py-4">
        {/* Search & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
          <div className="relative flex items-center gap-2">
            <FiSearch className="absolute left-3 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by organisation or charge point..."
              className={`w-64 pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
                darkMode
                  ? "bg-blue-700 text-white placeholder-gray-300 border-gray-600"
                  : "bg-white text-black border-gray-400 focus:border-green-500"
              }`}
            />
            <button
              onClick={() => setShowFilterModal(true)}
              title="Filter"
              className="p-2 text-sm border rounded-md border-gray-400 text-gray-700 hover:text-green-600"
            >
              <FiFilter size={16} />
            </button>
          </div>

          <Link
            to="/dashboard/admin/new-location"
            className="flex items-center gap-1 text-sm font-semibold"
          >
            <IoAddCircle size={16} /> Add Location
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <div className="max-w-[920px] w-full">
            <table className="min-w-[1200px] w-full border-collapse text-xs">
              <thead
                className={`sticky top-0 z-10 uppercase text-[11px] font-semibold ${
                  darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
                }`}
              >
                <tr>
                  <th className="px-4 py-2 whitespace-nowrap">Transection ID</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Organisation</th>
                  <th className="px-4 py-2">Charge Point</th>
                  <th className="px-4 py-2">Location Type</th>
                  <th className="px-4 py-2">Model Type</th>
                  <th className="px-4 py-2">Consumption (kWh)</th>
                  <th className="px-4 py-2">Amount (with taxes)</th>
                  <th className="px-4 py-2">Duration</th>
                  <th className="px-4 py-2">Stop Reason</th>
                  <th className="px-4 py-2">CutOff Amount</th>
                  <th className="px-4 py-2">Started At</th>
                  <th className="px-4 py-2">Session End At</th>
                  <th className="px-4 py-2">Updated Date</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody className={darkMode ? "text-white" : "text-gray-800"}>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan={15} className="text-center py-8 text-gray-500">
                      No records found.
                    </td>
                  </tr>
                ) : (
                  currentItems.map((point) => (
                    <React.Fragment key={point.transectionId}>
                      <tr
                        className={`border-b transition duration-200 ${
                          darkMode
                            ? "hover:bg-blue-800"
                            : "hover:bg-green-50 hover:text-green-600"
                        }`}
                      >
                        <td
                          className="px-4 py-2 flex gap-2 items-center w-[150px] cursor-pointer"
                          onClick={() => toggleRow(point.transectionId)}
                        >
                          <div className="bg-gray-100 t-1 rounded-full h-10 w-10 flex items-center justify-center">
                            {expandedRows.has(point.transectionId) ? (
                              <IoChevronUp  size={16} />
                            ) : (
                              <IoChevronDownSharp size={16} />
                            )}
                          </div>
                          <div className="flex items-center gap-2 font-semibold">
                            <MdBatteryChargingFull className="t-1" size={20} />
                            {point.transectionId}
                          </div>
                        </td>
                        <td className="px-4 py-2">
                             <span className={`px-2 py-1 rounded-full ${getStatusColor(point.status)}`}>
                  {point.status}
                </span>
                        </td>
                        
                        <td className="px-4 py-2">
                          <div className="font-semibold">{point.organisation}</div>
                          <div className="text-[10px]">{point.organisation}</div>
                        </td>
                        <td className="px-4 py-2">
                          <div className="font-semibold">{point.chargePoint}</div>
                          <div className="text-[10px]">{point.connector}</div>
                        </td>
                        <td className="px-4 py-2">{point.locationType}</td>
                        <td className="px-4 py-2">{point.modelType}</td>
                        <td className="px-4 py-2 text-center">{point.consumption}</td>
                        <td className="px-4 py-2 text-center">{point.amountWithTaxes}</td>
                        <td className="px-4 py-2 text-center">{point.duration}</td>
                        <td className="px-4 py-2 text-center">{point.stopReason}</td>
                        <td className="px-4 py-2 text-center">{point.cutOffAmount}</td>
                        <td className="px-4 py-2 text-center">{point.startedAt}</td>
                        <td className="px-4 py-2">{point.sessionEndAt}</td>
                        <td className="px-4 py-2">{point.updatedDate}</td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-3">
                            <button className="text-amber-400 hover:text-green-700" title="Edit">
                              <FaEdit />
                            </button>
                            <button className="text-red-400 hover:text-red-600" title="Delete">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expanded Row for Rate Details */}
                      {expandedRows.has(point.transectionId) && (
                        <tr className={darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-50 text-gray-700"}>
                          <td colSpan={15} className="text-center">
                            {point.rateDetails && point.rateDetails.length > 0 ? (
                              <RateTable rateDetails={point.rateDetails} />
                            ) : (
                              <div className="text-sm italic text-gray-500 dark:text-gray-400">
                                No rate details available
                              </div>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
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
          totalItems={filteredPoints.length}
          itemsPerPage={itemsPerPage}
        />
      </section>
    </section>
  );
};

export default ChargeSessionList;
