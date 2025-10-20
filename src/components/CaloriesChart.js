import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function CaloriesChart({ workouts }) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const caloriesPerDay = Array(7).fill(0);

  workouts.forEach((w) => {
    const dayIndex = new Date(w.date).getDay();
    caloriesPerDay[dayIndex] += Number(w.calories);
  });

  const data = {
    labels: days,
    datasets: [
      {
        label: 'Calories Burned',
        data: caloriesPerDay,
        backgroundColor: 'rgba(75,192,192,0.7)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Weekly Calories Burned' },
    },
  };

  return <div className="chart-container"><Bar data={data} options={options} /></div>;
}

export default CaloriesChart;
