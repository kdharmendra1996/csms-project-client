// chartData.js
export const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  datasets: [
    {
      label: 'Energy Delivered (kWh)',
      data: [320, 410, 380, 450, 490, 520, 610],
      borderColor: '#28a745',
      backgroundColor: 'rgba(40, 167, 69, 0.1)',
      tension: 0.4,
      pointBackgroundColor: '#28a745',
      pointRadius: 5,
    },
    {
      label: 'Sessions',
      data: [35, 50, 45, 60, 70, 80, 90],
      borderColor: '#146c43',
      backgroundColor: 'rgba(20, 108, 67, 0.1)',
      tension: 0.4,
      pointBackgroundColor: '#146c43',
      pointRadius: 5,
    },
  ],
};

// chartData.js
export const doughnutData = {
  labels: ['Users', 'Visitors', 'Subscribers'],
  datasets: [
    {
      data: [350, 200, 100],
      backgroundColor: ['#34D399', '#60A5FA', '#FBBF24'], // Tailwind: green-400, blue-400, yellow-400
      borderWidth: 0,
    },
  ],
};

