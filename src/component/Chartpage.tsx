// import React from 'react';
// import { Line } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js';

// // Register the components
// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// const Chartpage = () => {
//   // Sample data
//   const data = {
//     labels: ['January', 'February', 'March', 'April', 'May', 'June'], // X-axis
//     datasets: [
//       {
//         label: 'Sales',
//         data: [120, 190, 300, 250, 400, 350], // Y-axis
//         borderColor: 'rgba(75, 192, 192, 1)',
//         backgroundColor: 'rgba(75, 192, 192, 0.2)',
//         tension: 0.4,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top' as const,
//       },
//       title: {
//         display: true,
//         text: 'Monthly Sales Chart',
//       },
//     },
//   };

//   return (
//     <div className="p-10">
//       <h2>Sample Chart</h2>
//       <Line data={data} options={options} />
//     </div>
//   );
// };

// export default Chartpage;


import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Chartpage = () => {
  // Sample chart data
  const data = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [
      {
        label: 'Sales',
        data: [120, 190, 300, 250, 400, 350],
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false, // Important for responsiveness
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Monthly Sales Chart',
        font: { size: 16 },
      },
    },
    scales: {
      x: {
        ticks: { color: '#555' },
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#555' },
      },
    },
  };

  return (
    <div className="w-full flex justify-center items-center p-4 sm:p-6 md:p-10 bg-gray-50 min-h-screen">
      <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] bg-white p-4 sm:p-6 rounded-xl shadow-md">
        <h2 className="text-xl sm:text-2xl font-semibold text-center mb-6 text-gray-800">
          Sample Chart
        </h2>

        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px]">
          <Line data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Chartpage;

