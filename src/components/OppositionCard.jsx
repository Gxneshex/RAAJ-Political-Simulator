import React from 'react';

const OppositionCard = ({ rival, attack, onResponse }) => {
  if (!rival || !attack) return null;

  return (
    <div className="creation-card" style={{ 
      maxWidth: '600px', 
      border: '2px solid #ef4444', 
      background: 'rgba(239, 68, 68, 0.05)',
      animation: 'slideIn 0.5s ease-out'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#334155', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.5rem', border: '2px solid #ef4444' }}>
            👺
          </div>
          <div>
            <div style={{ fontSize: '1.1rem', fontWeight: '900', color: 'white' }}>{rival.name}</div>
            <div style={{ fontSize: '0.7rem', color: '#ef4444', fontWeight: 'bold' }}>LEADER: {rival.party}</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>AGGRESSION</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#ef4444' }}>{rival.aggression}%</div>
        </div>
      </div>

      <div style={{ 
        padding: '1.5rem', 
        background: 'rgba(0,0,0,0.3)', 
        borderRadius: '16px', 
        marginBottom: '2rem',
        borderLeft: '4px solid #ef4444'
      }}>
        <h3 style={{ color: '#ef4444', marginTop: 0, fontSize: '1.2rem' }}>🔴 ATTACK: {attack.type}</h3>
        <p style={{ margin: '0.5rem 0 0', color: 'var(--text-main)', fontSize: '1rem', lineHeight: '1.5' }}>
          {attack.description}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        <button 
          className="role-btn" 
          style={{ borderColor: '#3b82f6', color: '#3b82f6', background: 'rgba(59, 130, 246, 0.1)' }}
          onClick={() => onResponse('defend')}
        >
          🛡️ Defend
        </button>
        <button 
          className="role-btn" 
          style={{ borderColor: '#f59e0b', color: '#f59e0b', background: 'rgba(245, 158, 11, 0.1)' }}
          onClick={() => onResponse('negotiate')}
        >
          🤝 Negotiate
        </button>
        <button 
          className="role-btn" 
          style={{ borderColor: '#ef4444', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' }}
          onClick={() => onResponse('counter')}
        >
          ⚔️ Counter
        </button>
      </div>
    </div>
  );
};

export default OppositionCard;
