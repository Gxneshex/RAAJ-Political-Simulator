import React from 'react';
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
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const HistoryCharts = ({ history }) => {
  const labels = history.map((_, i) => `Turn ${i}`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Popularity',
        data: history.map(h => h.popularity),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        tension: 0.3
      },
      {
        label: 'Economy',
        data: history.map(h => h.economy),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3
      },
      {
        label: 'Law & Order',
        data: history.map(h => h.lawOrder),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.5)',
        tension: 0.3
      },
      {
        label: 'CBI Meter',
        data: history.map(h => h.corruption),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#fff', font: { family: 'Inter' } }
      },
      title: {
        display: true,
        text: 'Political Stat Progression',
        color: '#fff',
        font: { size: 16 }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        ticks: { color: 'rgba(255,255,255,0.5)' },
        grid: { color: 'rgba(255,255,255,0.1)' }
      },
      x: {
        ticks: { color: 'rgba(255,255,255,0.5)' },
        grid: { color: 'rgba(255,255,255,0.1)' }
      }
    }
  };

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "raaj_career_data.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div style={{ height: '400px', width: '100%', background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '20px', marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Performance Analytics</h3>
        <button 
          onClick={exportData}
          style={{ 
            background: 'rgba(255,255,255,0.1)', 
            border: '1px solid rgba(255,255,255,0.2)', 
            color: 'white', 
            padding: '0.4rem 1rem', 
            borderRadius: '8px', 
            fontSize: '0.7rem',
            cursor: 'pointer'
          }}
        >
          📥 Export JSON
        </button>
      </div>
      <div style={{ height: '320px' }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default HistoryCharts;
