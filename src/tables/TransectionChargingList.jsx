import React, { useContext } from "react";
import { IoChevronUp, IoChevronDownSharp } from "react-icons/io5";
import { MdBatteryChargingFull } from "react-icons/md";
import { FaEdit, FaTrash } from "react-icons/fa";
import { DarkModeContext } from "../theme/DarkModeContext";


const TransectionChargingList = ({ currentItems }) => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <table className="min-w-[1800px] w-full border-collapse text-xs">
      <thead
        className={`sticky top-0 z-10 uppercase text-[9px] font-semibold ${
          darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 t-1"
        }`}
      >
        <tr>
          <th className="px-4 py-2">Phone Number</th>
          <th className="px-4 py-2">Transaction Type</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Amount</th>
          <th className="px-4 py-2">Transaction Date</th>
          <th className="px-4 py-2">Update Date</th>
          <th className="px-4 py-2">Charging Session Tx Id</th>
          <th className="px-4 py-2">Card Number</th>
          <th className="px-4 py-2">Charge Point Id</th>
          <th className="px-4 py-2">Charge Point Name</th>
          <th className="px-4 py-2">Organisation</th>
          <th className="px-4 py-2">Location</th>
          <th className="px-4 py-2">Power Consumed</th>
          <th className="px-4 py-2">Duration (seconds)</th>
          <th className="px-4 py-2">Commission Mode</th>
          <th className="px-4 py-2">Connection Fee</th>
          <th className="px-4 py-2">Fixed Cost</th>
          <th className="px-4 py-2">Unit Cost</th>
          <th className="px-4 py-2">Total Before Tax</th>
          <th className="px-4 py-2">Total After Tax</th>
        </tr>
      </thead>
      <tbody className={darkMode ? "text-white" : "text-gray-800"}>
        {currentItems.length === 0 ? (
          <tr>
            <td colSpan={20} className="text-center py-8 text-gray-500">
              No records found.
            </td>
          </tr>
        ) : (
          currentItems.map((point) => (
            <tr
              key={point.transectionId}
              className={`border-b transition duration-200 ${
                darkMode
                  ? "hover:bg-blue-800"
                  : "hover:bg-green-50 hover:text-green-600"
              }`}
            >
              <td className="px-4 py-2">{point.phoneNumber}</td>
              <td className="px-4 py-2">{point.transactionType}</td>
              <td className="px-4 py-2">
                <span className={`px-2 py-1 rounded-full `}>
                  {point.status}
                </span>
              </td>
              <td className="px-4 py-2">{point.amountWithTaxes}</td>
              <td className="px-4 py-2">{point.startedAt}</td>
              <td className="px-4 py-2">{point.updatedDate}</td>
              <td className="px-4 py-2">
                <div
                  className="flex items-center gap-2 cursor-pointer"
                 
                >
                  
                  <span className="flex items-center gap-2 font-semibold t-1">
                    <MdBatteryChargingFull size={16} />
                    {point.transectionId}
                  </span>
                </div>
              </td>
              <td className="px-4 py-2">{point.cardNumber}</td>
              <td className="px-4 py-2">{point.chargePointId}</td>
              <td className="px-4 py-2">{point.chargePointName}</td>
              <td className="px-4 py-2">{point.organisationName}</td>
              <td className="px-4 py-2">{point.location}</td>
              <td className="px-4 py-2">{point.powerConsumed}</td>
              <td className="px-4 py-2">{point.duration}</td>
              <td className="px-4 py-2">{point.commissionMode}</td>
              <td className="px-4 py-2">{point.connectionFee}</td>
              <td className="px-4 py-2">{point.fixedCost}</td>
              <td className="px-4 py-2">{point.unitCost}</td>
              <td className="px-4 py-2">{point.totalBeforeTax}</td>
              <td className="px-4 py-2">{point.totalAfterTax}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default TransectionChargingList;
