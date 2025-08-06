// LineChartComponent.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { chartOptions } from './LineChart/chartConfig';
import { chartData } from '../data/chartData';

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

const LineChartComponent = () => {
  return (
    <div
      style={{
        backgroundColor: '#fff',
        padding: '24px',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        width: '550px',
        height: '400px',
      }}
    >
      <h4 className='uppercase mt-2 mb-1 font-bold text-sm'>OCPP Charging Metrics</h4>
      <Line data={chartData} options={chartOptions} />
    </div>
  );
};

export default LineChartComponent;
