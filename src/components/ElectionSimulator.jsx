import React, { useState, useEffect } from 'react';

const ElectionSimulator = ({ role, yearsInPower, stats, karma, onFinish }) => {
  const [blocs, setBlocs] = useState({
    obc: 40, sc: 15, st: 8, upper: 20, muslim: 15
  });
  const [regionSwing, setRegionSwing] = useState({
    north: 5, south: -5, east: 0, west: 2
  });

  const totalSeats = role === 'PM' ? 543 : 200; // Simplified state seats
  const majority = Math.ceil(totalSeats / 2) + 1;
  
  const [projectedSeats, setProjectedSeats] = useState(0);

  const calculateElection = () => {
    // Base vote share from popularity
    let voteShare = stats.popularity;
    
    // Anti-incumbency
    voteShare -= (yearsInPower * 2);
    
    // Caste weighting (simplified)
    const casteBonus = (blocs.obc * 0.1) + (blocs.sc * 0.05) + (blocs.upper * 0.05);
    voteShare += casteBonus;

    // Region impact
    const regionalBonus = (regionSwing.north + regionSwing.south + regionSwing.east + regionSwing.west) / 4;
    voteShare += regionalBonus;

    // Karma/Scandal impact
    if (karma < -50) voteShare -= 10;
    if (stats.corruption > 60) voteShare -= 15;

    // Convert vote share to seats (Power Law approx for India)
    // 40% vote share usually = landslide (300+ seats)
    // 25% vote share = hung parliament
    let seats = 0;
    if (voteShare > 45) seats = totalSeats * 0.7;
    else if (voteShare > 35) seats = totalSeats * 0.55;
    else if (voteShare > 25) seats = totalSeats * 0.35;
    else seats = totalSeats * 0.2;

    setProjectedSeats(Math.floor(seats));
  };

  useEffect(() => {
    calculateElection();
  }, [blocs, regionSwing]);

  return (
    <div className="creation-card" style={{ maxWidth: '900px', background: '#1a1a1a', border: '1px solid var(--accent-color)' }}>
      <h1 style={{ textAlign: 'center', color: 'var(--accent-color)' }}>{role} ELECTION 2026</h1>
      <p style={{ textAlign: 'center', opacity: 0.6 }}>Simulating national mood based on performance and caste mathematics.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '2rem' }}>
        <div>
          <h3 style={{ fontSize: '0.8rem', letterSpacing: '2px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>CASTE BLOC ALIGNMENT</h3>
          {Object.entries(blocs).map(([bloc, val]) => (
            <div key={bloc} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                <span>{bloc.toUpperCase()} Support</span>
                <span>{val}%</span>
              </div>
              <input 
                type="range" min="0" max="100" value={val} 
                onChange={(e) => setBlocs({...blocs, [bloc]: parseInt(e.target.value)})}
                style={{ width: '100%' }}
              />
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>PROJECTED SEATS</div>
          <div style={{ fontSize: '6rem', fontWeight: '900', color: projectedSeats >= majority ? '#10b981' : '#f59e0b' }}>
            {projectedSeats}
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>/ {totalSeats}</div>
          <div style={{ marginTop: '1rem', color: projectedSeats >= majority ? '#10b981' : '#ef4444' }}>
            {projectedSeats >= majority ? '🎉 FULL MAJORITY' : '⚖️ COALITION REQUIRED'}
          </div>
          <div style={{ fontSize: '0.7rem', marginTop: '1.5rem', opacity: 0.5 }}>
            Anti-Incumbency Factor: -{(yearsInPower * 2)}%<br/>
            Caste Swing: +{((blocs.obc * 0.1) + (blocs.sc * 0.05)).toFixed(1)}%
          </div>
        </div>
      </div>

      <button className="confirm-btn" style={{ marginTop: '3rem' }} onClick={() => onFinish(projectedSeats >= majority)}>
        FINAL VOTE COUNT
      </button>
    </div>
  );
};

export default ElectionSimulator;
