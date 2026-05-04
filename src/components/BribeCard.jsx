import React from 'react';

const BribeCard = ({ bribe, onAccept, onReject }) => {
  if (!bribe) return null;

  return (
    <div className="creation-card" style={{ 
      maxWidth: '500px', 
      border: '1px solid #f59e0b', 
      background: 'rgba(245, 158, 11, 0.05)',
      animation: 'shake 0.5s ease-in-out'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <span style={{ 
          background: '#f59e0b', 
          color: 'var(--primary-bg)', 
          padding: '0.3rem 1rem', 
          borderRadius: '30px', 
          fontSize: '0.8rem', 
          fontWeight: '900' 
        }}>
          ⚠️ CLANDESTINE OFFER
        </span>
      </div>

      <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: '#f59e0b' }}>
        A "Donation" from {bribe.source}
      </h2>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '1rem', 
        padding: '1.5rem', 
        background: 'rgba(0,0,0,0.2)', 
        borderRadius: '16px',
        marginBottom: '2rem'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginBottom: '0.3rem' }}>AMOUNT</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#10b981' }}>₹{bribe.amount} Cr</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginBottom: '0.3rem' }}>CBI RISK</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900', color: bribe.risk > 50 ? '#ef4444' : '#f59e0b' }}>{bribe.risk}%</div>
        </div>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', textAlign: 'center', marginBottom: '2rem', fontStyle: 'italic' }}>
        "{bribe.description}"
      </p>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          className="role-btn active" 
          style={{ background: '#10b981', borderColor: '#10b981' }}
          onClick={() => onAccept(bribe)}
        >
          Accept Bribe
        </button>
        <button 
          className="role-btn" 
          style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444', color: '#ef4444' }}
          onClick={onReject}
        >
          Decline
        </button>
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
};

export default BribeCard;
