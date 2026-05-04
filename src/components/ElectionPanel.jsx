import React from 'react';

const ElectionPanel = ({ day, pollMeter, onAction, budget }) => {
  return (
    <div className="cabinet-container">
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <span style={{ 
          background: 'var(--accent-color)', 
          color: 'var(--primary-bg)', 
          padding: '0.4rem 1.5rem', 
          borderRadius: '30px', 
          fontSize: '0.9rem', 
          fontWeight: '900' 
        }}>
          CAMPAIGN PHASE: DAY {day} OF 30
        </span>
      </div>

      <h1 style={{ marginBottom: '2rem' }}>The Campaign Trail</h1>

      <div style={{ 
        maxWidth: '700px', 
        margin: '0 auto', 
        padding: '2.5rem', 
        background: 'rgba(255,255,255,0.03)', 
        borderRadius: '32px',
        border: '1px solid var(--glass-border)',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>PROJECTED VOTE SHARE</div>
          <div style={{ 
            fontSize: '4rem', 
            fontWeight: '900', 
            color: pollMeter > 50 ? '#10b981' : '#ef4444',
            textShadow: '0 0 20px rgba(16, 185, 129, 0.3)'
          }}>
            {pollMeter.toFixed(1)}%
          </div>
          <div className="stat-mini-bar" style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.1)', marginTop: '1rem' }}>
            <div className="stat-mini-fill" style={{ 
              width: `${pollMeter}%`, 
              background: pollMeter > 50 ? '#10b981' : '#ef4444',
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
            }}></div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div 
            className="officer-card" 
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onAction('rally')}
          >
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📢</div>
            <div style={{ fontWeight: 'bold' }}>Hold Mega Rally</div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Large public gathering. High visibility.</p>
            <div style={{ marginTop: '1rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>Cost: ₹150 Cr</div>
          </div>

          <div 
            className="officer-card" 
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onAction('ads')}
          >
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📺</div>
            <div style={{ fontWeight: 'bold' }}>Blitz Ad Campaign</div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>TV and digital saturation.</p>
            <div style={{ marginTop: '1rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>Cost: ₹100 Cr</div>
          </div>
        </div>

        <button 
          className="confirm-btn" 
          style={{ marginTop: '2.5rem' }}
          onClick={() => onAction('next')}
        >
          Next Campaign Day ➔
        </button>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
        Current Secret Funds: ₹{budget} Cr
      </div>
    </div>
  );
};

export default ElectionPanel;
