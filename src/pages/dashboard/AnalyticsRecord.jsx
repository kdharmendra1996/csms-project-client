import React, { useContext, useState } from "react";
import { GiReceiveMoney } from "react-icons/gi";
import { BsCashCoin } from "react-icons/bs";
import { MdEvStation, MdCable } from "react-icons/md";
import { RiBattery2ChargeFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";
import CountUp from "react-countup";
import ChartCard from "../../chart/ChartCard";
import { analyticsData } from "../../data/dummy";
import { DarkModeContext } from "../../theme/DarkModeContext";

const recordBtn = ["Today", "This Week", "Previous Week", "This Month", "Previous Month"];

const iconMap = {
  "Charging Sessions": <BsCashCoin className="text-green-600 text-3xl" />,
  "Topup Amount": <GiReceiveMoney className="text-green-600 text-3xl" />,
  "Total kWh Consumed": <RiBattery2ChargeFill className="text-yellow-500 text-3xl" />,
  "Members Count": <FaUsers className="text-purple-500 text-3xl" />,
  "Charge Stations": <MdEvStation className="text-green-600 text-3xl" />,
  "Charge Points": <MdCable className="text-blue-500 text-3xl" />,
};

export const AnalyticsRecord = () => {
  const [activeFilter, setActiveFilter] = useState("This Week");
  const filtered = analyticsData[activeFilter];
  const { darkMode } = useContext(DarkModeContext);

  const chartConfigs = [
    {
      title: "Charge Points",
      type: "pie",
      data: {
        labels: ["Available", "In Use", "Under Maintenance"],
        datasets: [
          {
            data: filtered.charts["Charge Points"],
            backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
            borderWidth: 1,
          },
        ],
      },
    },
    {
      title: "Topups",
      type: "doughnut",
      data: {
        labels: ["Success", "Failed"],
        datasets: [
          {
            data: filtered.charts["Topups"],
            backgroundColor: ["#10b981", "#f43f5e"],
            borderWidth: 1,
          },
        ],
      },
    },
    {
      title: "Charge Requests",
      type: "doughnut",
      data: {
        labels: ["Approved", "Pending", "Rejected"],
        datasets: [
          {
            data: filtered.charts["Charge Requests"],
            backgroundColor: ["#3b82f6", "#eab308", "#f87171"],
            borderWidth: 1,
          },
        ],
      },
    },
    {
      title: "Charging Sessions",
      type: "pie",
      data: {
        labels: ["Completed", "In Progress", "Cancelled"],
        datasets: [
          {
            data: filtered.charts["Charging Sessions"],
            backgroundColor: ["#a855f7", "#93c5fd", "#ef4444"],
            borderWidth: 1,
          },
        ],
      },
    },
  ];

  return (
    <div className={`p-4 space-y-6 ${darkMode ? "bg-blue-950 text-gray-100" : "bg-white text-gray-900"}`}>
      
      {/* Filter Buttons */}
      <div className="flex justify-end gap-3 flex-wrap">
        {recordBtn.map((btn, idx) => (
          <button
            key={idx}
            onClick={() => setActiveFilter(btn)}
            className={`px-4 py-2 text-sm font-semibold rounded transition ${
              activeFilter === btn
                ? "text-green-600 border-b-2 border-green-500"
                : darkMode
                  ? "hover:bg-blue-900 text-gray-300"
                  : "hover:bg-green-100"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.stats.map((card, idx) => {
          const match = card.value.match(/^([^0-9]*)([\d,\.]+)\s*(.*)?$/);
          const [, prefix = "", num = "0", suffix = ""] = match || [];
          const value = parseFloat(num.replace(/,/g, ""));

          return (
            <div
              key={idx}
              className={`shadow-md rounded-2xl p-5 flex items-center space-x-4 transform transition duration-300 hover:scale-105 hover:shadow-xl group
                ${darkMode ? "bg-blue-900 text-white" : "bg-white text-black"}`}
            >
              <div className={`p-3 rounded-full ${darkMode ? "bg-blue-800" : "bg-gray-100"} group-hover:rotate-6 transition-transform duration-300`}>
                {iconMap[card.title]}
              </div>
              <div>
                <h2 className={`text-xs font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{card.title}</h2>
                <p className={`text-lg font-extrabold tracking-wide ${darkMode ? "text-white" : "text-gray-900"}`}>
                  {prefix}
                  <CountUp
                    end={value}
                    duration={1.2}
                    separator=","
                    decimals={num.includes(".") ? 1 : 0}
                  />
                  {suffix && ` ${suffix}`}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {chartConfigs.map((chart, idx) => (
          <ChartCard
            key={idx}
            title={chart.title}
            data={chart.data}
            type={chart.type}
            darkMode={darkMode}
          />
        ))}
      </div>
    </div>
  );
};
