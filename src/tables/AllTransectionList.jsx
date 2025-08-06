import React from "react";
import { IoChevronDownSharp, IoChevronUp } from "react-icons/io5";
import { MdBatteryChargingFull } from "react-icons/md";
import { FaEdit, FaTrash } from "react-icons/fa";
import { DarkModeContext } from "../theme/DarkModeContext";
import RateTable from "./RateTable";


const AllTransactionList = ({
  currentItems,
  expandedRows,
  toggleRow,
  getStatusColor,
}) => {
  const { darkMode } = React.useContext(DarkModeContext);

  return (
    <table className="min-w-[1200px] w-full border-collapse text-xs">
      <thead
        className={`sticky top-0 z-10 uppercase text-[11px] font-semibold ${
          darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
        }`}
      >
        <tr>
          <th className="px-4 py-2 whitespace-nowrap">ID</th>
          <th className="px-4 py-2">Phone Number</th>
          <th className="px-4 py-2">Transaction Type</th>
          <th className="px-4 py-2">Charge Point</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Amount</th>
          <th className="px-4 py-2">Transaction Date</th>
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
                  <div className="bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
                    {expandedRows.has(point.transectionId) ? (
                      <IoChevronUp size={16} />
                    ) : (
                      <IoChevronDownSharp size={16} />
                    )}
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <MdBatteryChargingFull size={20} />
                    {point.transectionId}
                  </div>
                </td>
                <td className="px-4 py-2">{point.phoneNumber}</td>
                <td className="px-4 py-2">{point.transactionType}</td>
                <td className="px-4 py-2">{point.chargePoint}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full ${getStatusColor(point.status)}`}
                  >
                    {point.status}
                  </span>
                </td>
                <td className="px-4 py-2">{point.amountWithTaxes}</td>
                <td className="px-4 py-2">{point.startedAt}</td>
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

              {expandedRows.has(point.transectionId) && (
                <tr
                  className={
                    darkMode
                      ? "bg-gray-800 text-gray-300"
                      : "bg-gray-50 text-gray-700"
                  }
                >
                  <td colSpan={15} className="text-center">
                    {point.rateDetails?.length > 0 ? (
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
  );
};

export default AllTransactionList;
