// barChartData.js
const barChartData = {
  labels: ['Station A', 'Station B', 'Station C', 'Station D', 'Station E'],
  datasets: [
    {
      label: 'Energy Delivered (kWh)',
      data: [300, 450, 380, 600, 500],
      backgroundColor: 'rgba(40, 167, 69, 0.6)',
      borderRadius: 8,
      barThickness: 30,
    },
  ],
};

export default barChartData;
