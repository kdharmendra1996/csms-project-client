// components/ChartCard.js
import React from "react";
import { Pie, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const ChartCard = ({ title, data, type = "pie" }) => {
  const ChartComponent = type === "doughnut" ? Doughnut : Pie;

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition duration-300 ease-in-out text-center flex flex-col justify-between h-72">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
      <div className="flex-grow flex items-center justify-center">
        <ChartComponent
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  boxWidth: 12,
                  padding: 15,
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default ChartCard;
