import React from 'react';

const MediaPanel = ({ outlets, onPresser, onGag, onPaid }) => {
  return (
    <div className="cabinet-container">
      <h1 style={{ marginBottom: '1rem' }}>Media Management</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2rem' }}>
        Control the narrative. Manage outlet biases or face the consequences of hostile coverage.
      </p>

      <div className="officer-grid">
        {outlets.map(outlet => {
          const isHostile = outlet.bias < 30;
          const isFriendly = outlet.bias > 70;
          
          return (
            <div 
              key={outlet.id} 
              className="officer-card" 
              style={{ 
                borderLeft: `4px solid ${isHostile ? '#ef4444' : isFriendly ? '#10b981' : '#f59e0b'}`,
                cursor: 'default'
              }}
            >
              <div className="officer-type" style={{ background: isHostile ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.1)' }}>
                {outlet.type}
              </div>
              <div className="officer-name">{outlet.name}</div>
              
              <div className="officer-stats">
                <div className="officer-stat-row">
                  <span>Bias Meter</span>
                  <div className="stat-mini-bar" style={{ width: '150px' }}>
                    <div className="stat-mini-fill" style={{ 
                      width: `${outlet.bias}%`, 
                      background: outlet.bias < 30 ? '#ef4444' : outlet.bias > 70 ? '#10b981' : '#f59e0b' 
                    }}></div>
                  </div>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textAlign: 'right' }}>
                  {outlet.bias}% {isHostile ? '(HOSTILE)' : isFriendly ? '(SUPPORTIVE)' : '(NEUTRAL)'}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1.5rem' }}>
                <button 
                  className="role-btn" 
                  style={{ fontSize: '0.7rem', padding: '0.5rem' }}
                  onClick={() => onGag(outlet.id)}
                >
                  🤐 Gag Order
                </button>
                <button 
                  className="role-btn" 
                  style={{ fontSize: '0.7rem', padding: '0.5rem', borderColor: '#10b981', color: '#10b981' }}
                  onClick={() => onPaid(outlet.id)}
                >
                  ₹ Paid Media
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
        <button className="confirm-btn" style={{ maxWidth: '300px' }} onClick={onPresser}>
          🎙️ Hold Press Conference
        </button>
      </div>
    </div>
  );
};

export default MediaPanel;
