import React, { useState, useContext } from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import { DarkModeContext } from "../theme/DarkModeContext";
import Pagination from "../components/Pagination";
import TransectionHeader from "../components/TransectionHeader";
import AllTransactionList from "./AllTransectionList";
import TransectionChargingList from "./TransectionChargingList";
import TopUpList from "./TopUpList";

const TransactionList = () => {
  const { darkMode } = useContext(DarkModeContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [selectedType, setSelectedType] = useState("All");

  const itemsPerPage = 10;

  const [transaction] = useState([
    {
      transectionId: "TXN-00123",
      phoneNumber: "9876543210",
      transactionType: "Online",
      chargePoint: "CP-Delhi-01",
      status: "Finished",
      organisation: "PowerGrid India",
      connector: "Type 2",
      locationType: "Urban",
      modelType: "Fast",
      consumption: "25 kWh",
      amountWithTaxes: "₹750",
      duration: "00:45:00",
      stopReason: "User Stopped",
      cutOffAmount: "₹800",
      startedAt: "2025-06-04 10:00 AM",
      sessionEndAt: "2025-06-04 10:45 AM",
      updatedDate: "2025-06-05",
      rateDetails: [
        { type: "Base Rate", value: "₹20/kWh" },
        { type: "Tax", value: "18%" },
      ],
    },
    {
      transectionId: "TXN-00456",
      phoneNumber: "9123456789",
      transactionType: "Card",
      chargePoint: "CP-Mumbai-04",
      status: "Error",
      organisation: "Tata EV Infra",
      connector: "CCS",
      locationType: "Highway",
      modelType: "Superfast",
      consumption: "40 kWh",
      amountWithTaxes: "₹1200",
      duration: "00:30:00",
      stopReason: "Error: Power Fault",
      cutOffAmount: "₹0",
      startedAt: "2025-06-03 03:00 PM",
      sessionEndAt: "2025-06-03 03:30 PM",
      updatedDate: "2025-06-05",
      rateDetails: [
        { type: "Base Rate", value: "₹25/kWh" },
        { type: "Convenience Fee", value: "₹50" },
      ],
    },
  ]);

  const filteredPoints = transaction.filter(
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

  const handleTypeChange = (type) => setSelectedType(type);

  const handleRefresh = () => {
    console.log("Refreshing transaction list...");
    // TODO: trigger refresh logic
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
      className={`mx-auto p-4 rounded-sm shadow transition-colors w-full ${
        darkMode ? "bg-blue-950 text-white" : "bg-white"
      }`}
    >
      <section className="max-w-7xl mx-auto py-4">
        <TransectionHeader
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
          setShowFilterModal={setShowFilterModal}
          selectedType={selectedType}
          setSelectedType={handleTypeChange}
          onRefreshClick={handleRefresh}
        />

        <div className="overflow-x-auto">
          <div className="max-w-[920px] w-full">
            {selectedType === "All" && (
              <AllTransactionList
                currentItems={currentItems}
                expandedRows={expandedRows}
                toggleRow={toggleRow}
                getStatusColor={getStatusColor}
              />
            )}

            {selectedType === "Topup" && (
              <TopUpList currentItems={currentItems} />
            )}

            {selectedType === "Charging" && (
              <TransectionChargingList currentItems={currentItems} />
            )}
          </div>
        </div>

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

export default TransactionList;
