import React from 'react';

const DiplomacyPanel = ({ role, relations, onAction, currentEvent }) => {
  return (
    <div className="cabinet-container">
      <h1 style={{ marginBottom: '1rem' }}>
        {role === 'PM' ? 'Global Diplomacy' : 'State-Center Relations'}
      </h1>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2rem' }}>
        {role === 'PM' 
          ? 'Manage international ties and global trade. Stability abroad ensures growth at home.' 
          : 'Negotiate with the Union Government and neighboring states for grants and cooperation.'}
      </p>

      {currentEvent && (
        <div 
          className="creation-card" 
          style={{ 
            maxWidth: '100%', 
            marginBottom: '2rem', 
            border: '2px solid var(--accent-color)',
            background: 'rgba(59, 130, 246, 0.05)' 
          }}
        >
          <div style={{ color: 'var(--accent-color)', fontWeight: '900', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            DIPLOMATIC ALERT
          </div>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{currentEvent.title}</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
            {currentEvent.description}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <button 
              className="role-btn active" 
              style={{ padding: '0.8rem' }}
              onClick={() => onAction(currentEvent.id, 'accept')}
            >
              🤝 Accept
            </button>
            <button 
              className="role-btn" 
              style={{ padding: '0.8rem' }}
              onClick={() => onAction(currentEvent.id, 'reject')}
            >
              ❌ Reject
            </button>
          </div>
        </div>
      )}

      <div className="officer-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
        {relations.map(entity => (
          <div key={entity.id} className="officer-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{entity.flag}</div>
            <div className="officer-name">{entity.name}</div>
            
            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '0.4rem' }}>
                <span>RELATIONS</span>
                <span style={{ color: entity.status > 50 ? '#10b981' : '#f59e0b' }}>{entity.status}%</span>
              </div>
              <div className="stat-mini-bar" style={{ width: '100%' }}>
                <div className="stat-mini-fill" style={{ 
                  width: `${entity.status}%`, 
                  background: entity.status > 50 ? '#10b981' : '#f59e0b' 
                }}></div>
              </div>
            </div>
            
            <div style={{ 
              fontSize: '0.6rem', 
              marginTop: '1rem', 
              color: 'var(--text-dim)', 
              textTransform: 'uppercase', 
              letterSpacing: '1px' 
            }}>
              {entity.status > 70 ? 'Strong Ally' : entity.status > 40 ? 'Stable' : 'Hostile'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiplomacyPanel;
