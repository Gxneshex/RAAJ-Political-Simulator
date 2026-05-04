import React, { useEffect, useRef } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const journalists = ["Barkha Sharma", "Arnab Goswami-ji", "Rajdeep Sardesai", "Palki Sharma", "Ravish Kumar"];

const ScandalFrontPage = ({ scandal, playerName, onContinue }) => {
  const journalist = journalists[Math.floor(Math.random() * journalists.length)];
  const trust = 100 - (scandal.exposure || 50);
  
  const chartData = {
    labels: ['Trust', 'Suspicion'],
    datasets: [{
      data: [trust, 100 - trust],
      backgroundColor: ['#10b981', '#ef4444'],
      borderWidth: 0,
    }]
  };

  const handleShare = () => {
    const text = `🚨 BREAKING NEWS 🚨\n${playerName} implicated in ${scandal.realName}!\nAmount: ${scandal.amount}\n"Sources say the cover-up is failing."\nPlay RAAJ: Political Simulator.`;
    navigator.clipboard.writeText(text);
    alert("Scandal summary copied to clipboard!");
  };

  return (
    <div className="newspaper-container" style={{ maxWidth: '800px', margin: '0 auto', background: '#f5f5f5', color: '#1a1a1a', padding: '3rem', fontFamily: "'Playfair Display', serif", boxShadow: '0 0 50px rgba(0,0,0,0.5)' }}>
      <div style={{ textAlign: 'center', borderBottom: '4px double #1a1a1a', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3.5rem', letterSpacing: '-2px', margin: 0 }}>THE REPUBLIC TIMES</h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
          <span>VOL CLXII ... NO. 42</span>
          <span>ESTABLISHED 1947</span>
          <span>₹10.00</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', lineHeight: '1.1', margin: '0 0 1rem 0', fontWeight: '900' }}>
            {playerName.toUpperCase()} IMPLICATED IN {scandal.amount} {scandal.id.toUpperCase()} GRAFT
          </h2>
          <div style={{ fontStyle: 'italic', marginBottom: '1.5rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>
            By {journalist}, Investigative Bureau
          </div>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', textAlign: 'justify' }}>
            NEW DELHI — Explosive documents leaked to this publication suggest that the current administration 
            systematically bypassed oversight to facilitate the {scandal.mechanism}. 
            The scale of the irregularity, estimated at {scandal.amount}, has sent shockwaves through the capital.
          </p>
          <div style={{ background: '#eee', padding: '1.5rem', borderLeft: '5px solid #1a1a1a', margin: '1.5rem 0' }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>"Sources close to the PMO suggest that the cover-up attempt involving '{scandal.coverUp}' has effectively collapsed under judicial scrutiny."</p>
          </div>
        </div>

        <div style={{ borderLeft: '1px solid #ccc', paddingLeft: '2rem' }}>
          <h3 style={{ fontSize: '0.9rem', textAlign: 'center', marginBottom: '1rem' }}>PUBLIC TRUST METER</h3>
          <div style={{ width: '100%', maxWidth: '200px', margin: '0 auto' }}>
            <Doughnut data={chartData} options={{ plugins: { legend: { display: false } } }} />
          </div>
          <p style={{ fontSize: '0.8rem', textAlign: 'center', marginTop: '1rem', opacity: 0.8 }}>
            Polls indicate {100 - trust}% of the electorate now views the administration with suspicion.
          </p>
          
          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button className="confirm-btn" style={{ background: '#1a1a1a', color: 'white', padding: '0.8rem' }} onClick={handleShare}>SHARE SCANDAL</button>
            <button className="confirm-btn" style={{ background: 'none', border: '1px solid #1a1a1a', color: '#1a1a1a', padding: '0.8rem' }} onClick={onContinue}>DISMISS PAPER</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScandalFrontPage;
