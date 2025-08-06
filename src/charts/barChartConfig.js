// barChartConfig.js
const barChartOptions = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      color: '#28a745',
      font: {
        size: 20,
        weight: 'bold',
      },
      padding: {
        top: 10,
        bottom: 20,
      },
    },
    tooltip: {
      callbacks: {
        label: context => `${context.parsed.y} kWh`,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: '#333',
        font: { size: 12 },
      },
      grid: {
        display: false,
      },
    },
    y: {
      ticks: {
        color: '#333',
        font: { size: 12 },
        callback: value => `${value} kWh`,
      },
      grid: {
        color: '#eee',
      },
    },
  },
};

export default barChartOptions;
