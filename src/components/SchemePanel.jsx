import React from 'react';

export const schemesData = [
  { id: 1, name: "Universal Health Cover", cost: 500, popularity: 20, economy: -10, duration: 5, description: "Free healthcare for all citizens. Massive popularity boost but expensive." },
  { id: 2, name: "Direct Benefit Transfer", cost: 300, popularity: 15, economy: -5, duration: 3, description: "Direct cash to poor households. Fast implementation, high public favor." },
  { id: 3, name: "Digital India Push", cost: 200, popularity: 5, economy: 15, duration: 4, description: "Broadband and tech infrastructure. Boosts long-term economy." },
  { id: 4, name: "Smart Cities Mission", cost: 400, popularity: 10, economy: 10, duration: 5, description: "Urban infrastructure overhaul. Good for growth and image." },
  { id: 5, name: "Green Energy Subsidy", cost: 250, popularity: 8, economy: 5, duration: 4, description: "Subsidies for solar and wind. International praise and future-proofing." },
  { id: 6, name: "Farmer Debt Waiver", cost: 600, popularity: 25, economy: -20, duration: 3, description: "Wiping clean agricultural loans. Huge rural support, fiscal strain." },
  { id: 7, name: "Industrial Corridor", cost: 450, popularity: 5, economy: 20, duration: 5, description: "Manufacturing hubs. Economic engine, but slow results." },
  { id: 8, name: "Educational Reform", cost: 200, popularity: 10, economy: 10, duration: 4, description: "Updating curriculum and school infra. Long-term human capital." },
  { id: 9, name: "Housing For All", cost: 350, popularity: 18, economy: -5, duration: 4, description: "Affordable housing projects. Essential for social stability." },
  { id: 10, name: "Startup India Fund", cost: 150, popularity: 5, economy: 12, duration: 3, description: "VC fund for entrepreneurs. Stimulates innovation and jobs." }
];

const SchemePanel = ({ activeSchemes, onLaunch, budget }) => {
  return (
    <div className="cabinet-container">
      <h1 style={{ marginBottom: '1rem' }}>Welfare Scheme Launcher</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2rem' }}>
        Invest national resources into strategic programs. Success depends on your IAS officers.
      </p>

      <div className="officer-grid">
        {schemesData.map(scheme => {
          const isActive = activeSchemes.some(s => s.id === scheme.id);
          
          return (
            <div 
              key={scheme.id} 
              className={`officer-card ${isActive ? 'selected' : ''}`}
              style={{ cursor: isActive ? 'default' : 'pointer', opacity: isActive ? 0.7 : 1 }}
              onClick={() => !isActive && onLaunch(scheme)}
            >
              <div className="officer-type" style={{ background: 'var(--accent-color)' }}>
                {isActive ? `IMPLEMENTING (${activeSchemes.find(s => s.id === scheme.id).remaining} Turns Left)` : 'AVAILABLE'}
              </div>
              <div className="officer-name">{scheme.name}</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', margin: '0.5rem 0' }}>{scheme.description}</p>
              
              <div className="officer-stats">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
                  <span>COST</span>
                  <span style={{ color: '#ef4444' }}>₹{scheme.cost} Cr</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span>BENEFIT</span>
                  <span style={{ color: '#10b981' }}>+{scheme.popularity}% Pop / +{scheme.economy}% Eco</span>
                </div>
              </div>

              {!isActive && (
                <button className="role-btn active" style={{ marginTop: '1rem', width: '100%' }}>
                  Launch Scheme
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SchemePanel;
