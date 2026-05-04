import React from 'react';

const CrisisCard = ({ crisis, stage, onChoice }) => {
  const currentStage = crisis.stages[stage];

  return (
    <div className="creation-card" style={{ 
      maxWidth: '650px', 
      border: '2px solid #ef4444',
      background: 'rgba(239, 68, 68, 0.05)',
      boxShadow: '0 0 50px rgba(239, 68, 68, 0.2)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div style={{ 
          display: 'inline-block',
          background: '#ef4444', 
          color: 'white', 
          padding: '0.4rem 1.5rem', 
          borderRadius: '4px', 
          fontSize: '0.8rem', 
          fontWeight: '900',
          letterSpacing: '2px',
          animation: 'pulse 1.5s infinite'
        }}>
          CRISIS: STAGE {stage + 1} OF 3
        </div>
      </div>

      <h1 style={{ color: 'white', background: 'none', webkitTextFillColor: 'white', fontSize: '2.2rem', textAlign: 'center' }}>
        {currentStage.title}
      </h1>

      <p style={{ fontSize: '1.1rem', textAlign: 'center', color: 'var(--text-main)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
        {currentStage.description}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        {currentStage.choices.map((choice, i) => (
          <button 
            key={i}
            className="role-btn active" 
            style={{ 
              height: 'auto', 
              padding: '1.2rem', 
              textAlign: 'left',
              borderColor: 'rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)'
            }}
            onClick={() => onChoice(choice)}
          >
            <div style={{ fontWeight: 'bold', fontSize: '1rem', marginBottom: '0.3rem' }}>{choice.text}</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{choice.impactText}</div>
          </button>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.02); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default CrisisCard;
