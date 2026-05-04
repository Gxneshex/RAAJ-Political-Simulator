import React from 'react';

const ThreatCard = ({ level, onAction }) => {
  const getThreatLabel = () => {
    if (level === 3) return "ELEVATED";
    if (level === 4) return "SEVERE";
    return "CRITICAL";
  };

  const getThreatColor = () => {
    if (level === 3) return "#f59e0b";
    if (level === 4) return "#f97316";
    return "#ef4444";
  };

  return (
    <div className="creation-card" style={{ 
      maxWidth: '600px', 
      border: `3px solid ${getThreatColor()}`,
      background: 'rgba(0,0,0,0.4)',
      boxShadow: `0 0 50px ${getThreatColor()}44`
    }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ 
          display: 'inline-block',
          background: getThreatColor(), 
          color: 'white', 
          padding: '0.4rem 1.5rem', 
          borderRadius: '4px', 
          fontSize: '1rem', 
          fontWeight: '900',
          letterSpacing: '3px',
          animation: 'pulse 1s infinite'
        }}>
          THREAT LEVEL: {getThreatLabel()}
        </div>
      </div>

      <h1 style={{ color: 'white', background: 'none', webkitTextFillColor: 'white', fontSize: '2.5rem', textAlign: 'center' }}>
        Assassination Plot Detected
      </h1>

      <p style={{ fontSize: '1.1rem', textAlign: 'center', color: 'var(--text-main)', marginBottom: '2rem', lineHeight: '1.6' }}>
        Intelligence reports suggest a highly organized cell is planning an attack on your convoy. 
        Your current security detail is inadequate.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        <button 
          className="role-btn active" 
          style={{ background: '#3b82f6', borderColor: '#3b82f6', height: 'auto', padding: '1.2rem' }}
          onClick={() => onAction('security')}
        >
          <div style={{ fontWeight: '900' }}>UPGRADE SECURITY DETAIL</div>
          <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>COST: ₹300 Cr + 10% Popularity (Militarization)</div>
        </button>
        
        <button 
          className="role-btn" 
          style={{ height: 'auto', padding: '1.2rem', borderColor: '#f59e0b', color: '#f59e0b' }}
          onClick={() => onAction('negotiate')}
        >
          <div style={{ fontWeight: '900' }}>NEGOTIATE WITH AGITATORS</div>
          <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>COST: 15% Law & Order + 5% Corruption</div>
        </button>

        <button 
          className="role-btn" 
          style={{ height: 'auto', padding: '1.2rem', borderColor: '#ef4444', color: '#ef4444' }}
          onClick={() => onAction('ignore')}
        >
          <div style={{ fontWeight: '900' }}>IGNORE THREAT</div>
          <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>DANGER: {level * 15}% RISK OF DEATH</div>
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.6; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ThreatCard;
