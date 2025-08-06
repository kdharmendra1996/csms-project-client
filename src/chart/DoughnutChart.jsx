import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

// You can pass this as props too for reusability
const chartData = {
  labels: ['Charge Sessions - Completed', 'Topups - Failed', 'Topups - Completed'],
  datasets: [
    {
      label: 'Status',
      data: [120, 30, 100], // Sample data
      backgroundColor: [
        'rgba(34, 197, 94, 0.6)',   // green - completed
        'rgba(239, 68, 68, 0.6)',   // red - failed
        'rgba(59, 130, 246, 0.6)',  // blue - completed topup
      ],
      borderColor: [
        'rgba(34, 197, 94, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(59, 130, 246, 1)',
      ],
      borderWidth: 1,
    },
  ],
};

export const DoughnutChart = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center w-full h-full">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">Session & Topup Stats</h3>
      <div className="h-60 flex items-center justify-center">
        <Doughnut data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
};
