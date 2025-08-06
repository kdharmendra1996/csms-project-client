// chartConfig.js
export const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#333',
        font: {
          size: 14,
          weight: 'semibold',
        },
      },
    },
    title: {
      display: true,
      color: '#28a745',
      textAlign:"left",
      font: {
        size: 20,
        weight: 'bold',
      },
      padding: {
        top: 10,
        bottom: 20,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: '#333',
        font: {
          size: 12,
        },
      },
      grid: {
        color: '#eee',
      },
    },
    y: {
      ticks: {
        color: '#333',
        font: {
          size: 12,
        },
      },
      grid: {
        color: '#eee',
      },
    },
  },
};



// chartConfig.js
export const doughnutOptions = {
  responsive: true,
  cutout: '70%', // Inner radius
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#4B5563', // Tailwind's gray-600
        font: {
          size: 12,
        },
      },
    },
    tooltip: {
      callbacks: {
        label: function (context) {
          const label = context.label || '';
          const value = context.parsed || 0;
          return `${label}: ${value}`;
        },
      },
    },
  },
};
