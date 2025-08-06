import React, { useContext } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { FaUser, FaChartBar, FaBolt, FaBatteryHalf } from 'react-icons/fa';
import barChartData from '../data/barChartData';
import barChartOptions from './barChartConfig';
import { DarkModeContext } from '../theme/DarkModeContext';

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

const features = [
  { icon: <FaUser />, title: 'Users' },
  { icon: <FaChartBar />, title: 'Reports' },
  { icon: <FaBolt />, title: 'Energy' },
  { icon: <FaBatteryHalf />, title: 'Battery' },
];

const progressStats = [36, 50, 70, 90];

const BarChartComponent = () => {
  const { darkMode } = useContext(DarkModeContext);

  const containerStyles = {
    backgroundColor: darkMode ? '#23387' : '#fff',
    color: darkMode ? '#f5f5f5' : '#000',
    padding: '20px',
    borderRadius: '16px',
    boxShadow: darkMode
      ? '0 4px 12px rgba(0, 0, 0, 0.6)'
      : '0 4px 12px rgba(0,0,0,0.1)',
    maxWidth: '430px',
  };

  const cardBackground = darkMode ? '#2c2c3c' : '#f8f9fa';
  const iconColor = darkMode ? '#66b2ff' : '#06b014';
  const textColor = darkMode ? '#e0e0e0' : '#000';

  return (
    <div style={containerStyles}>
      <h2 className='uppercase font-semibold t-1' style={{ marginBottom: '1rem', fontSize: '20px' }}>
        Energy Overview
      </h2>

      <Bar data={barChartData} options={barChartOptions} />

      <div style={{ marginTop: '2rem' }}>
        <h3 className='font-semibold' style={{ fontSize: '18px', marginBottom: '0.5rem' }}>Active Users</h3>
        <p className='text-xs' style={{ color: '#28a745', marginBottom: '1rem' }}>(+23%) than last week</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          marginBottom: '1rem',
        }}>
          {features.map((item, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              background: cardBackground,
              padding: '8px 12px',
              borderRadius: '10px',
            }}>
              <span style={{ fontSize: '16px', marginRight: '10px', color: iconColor }}>
                {item.icon}
              </span>
              <span className='text-xs' style={{ fontWeight: 600, color: textColor }}>{item.title}</span>
            </div>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
        }}>
          {progressStats.map((value, index) => (
            <div key={index} style={{
              backgroundColor: cardBackground,
              padding: '10px',
              borderRadius: '10px',
              textAlign: 'center',
              color: textColor,
            }}>
              <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
                {value}k
              </div>
              <progress
                value={value}
                max="100"
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  backgroundColor: darkMode ? '#444' : '#06b014',
                }}
              ></progress>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BarChartComponent;
