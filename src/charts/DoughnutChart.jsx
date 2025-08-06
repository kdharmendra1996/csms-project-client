// components/DoughnutChart.jsx
import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { doughnutOptions } from './LineChart/chartConfig'; // adjust path as needed
import { doughnutData } from '../data/chartData'; // example data import

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = () => {
  return (
    <div
      style={{
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        height: '400px',
        width: '300px',
      }}
    >
      <Doughnut data={doughnutData} options={doughnutOptions} />
    </div>
  );
};

export default DoughnutChart;
