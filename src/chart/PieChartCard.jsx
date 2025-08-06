// components/PieChartCard.js
import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChartCard = ({ title, data }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center">
      <h3 className="font-semibold mb-4 text-gray-700">{title}</h3>
      <div className="h-40 flex items-center justify-center">
        <Pie data={data} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
};

export default PieChartCard;
