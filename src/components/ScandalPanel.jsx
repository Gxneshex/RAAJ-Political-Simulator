import React from 'react';

const ScandalPanel = ({ scandals, onAction }) => {
  return (
    <div className="cabinet-container">
      <h1 style={{ marginBottom: '1rem' }}>Scandal Control Center</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2rem' }}>
        Unresolved scandals will destroy your popularity. Suppress the truth before it's too late.
      </p>

      <div className="officer-grid">
        {scandals.map(scandal => {
          const isCritical = scandal.exposure > 70;
          
          return (
            <div 
              key={scandal.id} 
              className="officer-card" 
              style={{ 
                borderLeft: `4px solid ${isCritical ? '#ef4444' : '#f59e0b'}`,
                background: isCritical ? 'rgba(239, 68, 68, 0.05)' : 'var(--card-bg)'
              }}
            >
              <div className="officer-type" style={{ background: isCritical ? '#ef4444' : 'rgba(255,255,255,0.1)' }}>
                {scandal.type}
              </div>
              <div className="officer-name">{scandal.name}</div>
              
              <div className="officer-stats" style={{ marginTop: '1rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '0.3rem' }}>
                    <span>EXPOSURE</span>
                    <span style={{ color: isCritical ? '#ef4444' : 'white' }}>{scandal.exposure}%</span>
                  </div>
                  <div className="stat-mini-bar" style={{ width: '100%' }}>
                    <div className="stat-mini-fill" style={{ 
                      width: `${scandal.exposure}%`, 
                      background: isCritical ? '#ef4444' : '#f59e0b',
                      transition: 'width 0.5s ease'
                    }}></div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                  <button 
                    className="role-btn active" 
                    style={{ fontSize: '0.7rem', padding: '0.6rem' }}
                    onClick={() => onAction(scandal.id, 'shuffle')}
                  >
                    🔄 CBI Shuffle (Risk CBI Meter)
                  </button>
                  <button 
                    className="role-btn active" 
                    style={{ fontSize: '0.7rem', padding: '0.6rem', background: '#3b82f6', borderColor: '#3b82f6' }}
                    onClick={() => onAction(scandal.id, 'buy')}
                  >
                    ₹ Media Buy (₹150 Cr)
                  </button>
                  <button 
                    className="role-btn active" 
                    style={{ fontSize: '0.7rem', padding: '0.6rem', background: '#ef4444', borderColor: '#ef4444' }}
                    onClick={() => onAction(scandal.id, 'silence')}
                  >
                    🤫 Silence Witness (Risk Threat Level)
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {scandals.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
          <p>No active scandals. Your administration is currently clean.</p>
        </div>
      )}
    </div>
  );
};

export default ScandalPanel;
