import React from 'react';

const IDCard = ({ formData, stats, onReset }) => {
  return (
    <div className="id-card-container">
      <div className="creation-card id-card" style={{ maxWidth: '500px', textAlign: 'center', padding: '1rem' }}>
        <div style={{
          background: `linear-gradient(135deg, var(--${formData.ideology}), #1e293b)`,
          borderRadius: '20px',
          padding: '2.5rem',
          border: '2px solid rgba(255,255,255,0.2)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}>
          {/* Decorative Elements */}
          <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
          <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', background: 'rgba(0,0,0,0.1)', borderRadius: '50%' }}></div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '2px' }}>GOVERNMENT OF INDIA</div>
              <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'white' }}>RAAJ SIMULATOR</div>
            </div>
            <div style={{ fontSize: '1.5rem' }}>🇮🇳</div>
          </div>
          
          <div style={{ 
            width: '140px', 
            height: '140px', 
            borderRadius: '24px', 
            background: '#0f172a', 
            margin: '0 auto 1.5rem', 
            border: '4px solid rgba(255,255,255,0.3)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '4rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}>
            👤
          </div>

          <h1 style={{ 
            margin: '0', 
            fontSize: '2rem', 
            color: 'white', 
            background: 'none', 
            WebkitTextFillColor: 'white',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            {formData.name || 'DEAR LEADER'}
          </h1>
          
          <div style={{ 
            display: 'inline-block', 
            padding: '0.4rem 1rem', 
            background: 'rgba(255,255,255,0.1)', 
            borderRadius: '30px', 
            marginTop: '0.5rem',
            fontSize: '0.9rem',
            color: 'white',
            fontWeight: '600'
          }}>
            {formData.role === 'PM' ? 'Prime Minister' : `CM of ${formData.state}`}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '3rem', textAlign: 'left', fontSize: '0.8rem' }}>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem', textTransform: 'uppercase' }}>Ideology</div>
              <div style={{ color: 'white', fontWeight: '800', fontSize: '1rem', textTransform: 'uppercase' }}>{formData.ideology}</div>
            </div>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem', textTransform: 'uppercase' }}>Stability Index</div>
              <div style={{ color: 'white', fontWeight: '800', fontSize: '1rem' }}>{Math.floor((stats.popularity + stats.economy + stats.lawOrder) / 3)}%</div>
            </div>
          </div>

          <div style={{ 
            marginTop: '3rem', 
            paddingTop: '1rem', 
            borderTop: '1px solid rgba(255,255,255,0.1)', 
            fontSize: '0.6rem', 
            color: 'rgba(255,255,255,0.4)',
            display: 'flex',
            justifyContent: 'space-between'
          }}>
            <span>ISSUED: MAY 2026</span>
            <span>NO: {Math.floor(Math.random() * 900000) + 100000}</span>
          </div>
        </div>
        
        <button 
          className="confirm-btn" 
          style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}
          onClick={onReset}
        >
          Return to Headquarters
        </button>
      </div>
    </div>
  );
};

export default IDCard;
