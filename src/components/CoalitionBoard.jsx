import React from 'react';

const CoalitionBoard = ({ allies, onSatisfy, isMinority }) => {
  return (
    <div className="cabinet-container">
      <h1 style={{ marginBottom: '1rem' }}>Coalition Management</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2rem' }}>
        Keep your allies happy or face the gridlock of a minority government.
      </p>

      {isMinority && (
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.1)', 
          border: '1px solid #ef4444', 
          color: '#ef4444', 
          padding: '1rem', 
          borderRadius: '12px', 
          textAlign: 'center', 
          marginBottom: '2rem',
          fontWeight: '900',
          letterSpacing: '1px'
        }}>
          ⚠️ MINORITY GOVERNMENT STATUS: ACTIVE
        </div>
      )}

      <div className="officer-grid">
        {allies.map(ally => {
          const isCritical = ally.support < 30;
          
          return (
            <div 
              key={ally.id} 
              className="officer-card" 
              style={{ 
                borderLeft: `4px solid ${isCritical ? '#ef4444' : '#10b981'}`,
                opacity: ally.exited ? 0.4 : 1
              }}
            >
              <div className="officer-type" style={{ background: 'rgba(255,255,255,0.1)' }}>
                {ally.seats} SEATS
              </div>
              <div className="officer-name">{ally.name}</div>
              
              <div className="officer-stats" style={{ marginTop: '1rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '0.3rem' }}>
                    <span>SUPPORT</span>
                    <span>{ally.support}%</span>
                  </div>
                  <div className="stat-mini-bar" style={{ width: '100%' }}>
                    <div className="stat-mini-fill" style={{ width: `${ally.support}%`, background: isCritical ? '#ef4444' : '#10b981' }}></div>
                  </div>
                </div>

                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.8rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Current Demand</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 'bold', margin: '0.3rem 0' }}>{ally.demandText}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--accent-color)' }}>Cost: {ally.demandCost}</div>
                </div>
              </div>

              {!ally.exited && (
                <button 
                  className="role-btn active" 
                  style={{ marginTop: '1.5rem', width: '100%', fontSize: '0.8rem' }}
                  onClick={() => onSatisfy(ally.id)}
                >
                  🤝 Satisfy Demand
                </button>
              )}
              {ally.exited && (
                <div style={{ textAlign: 'center', marginTop: '1.5rem', color: '#ef4444', fontWeight: 'bold', fontSize: '0.8rem' }}>
                  PARTNER EXITED
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CoalitionBoard;
