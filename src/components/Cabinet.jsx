import React, { useState, useEffect } from 'react';
import Chance from 'chance';

const chance = new Chance();

const IllegalOrders = [
  { id: 'transfer', label: 'Transfer Honest Officer', cost: 'Loyalty -10', desc: 'Remove a roadblock to your projects.' },
  { id: 'suppress', label: 'Suppress FIR', cost: 'Loyalty -15', desc: 'Keep a scandal out of the police records.' },
  { id: 'encounter', label: 'Fake Encounter', cost: 'Loyalty -20', desc: 'Eliminate a threat permanently.' },
  { id: 'land', label: 'Land Acquisition', cost: 'Loyalty -12', desc: 'Forcibly acquire land for "development".' }
];

const Cabinet = ({ appointedOfficers, onAppoint, onIllegalOrder, onConfirm }) => {
  const [selectedForOrder, setSelectedForOrder] = useState(null);

  return (
    <div className="cabinet-container fade-in">
      <h1 className="title-glow" style={{ marginBottom: '1rem' }}>The Inner Circle</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginBottom: '2.5rem' }}>
        Manage your officers. Issue orders, but beware their breaking point.
      </p>

      <div className="officer-grid">
        {appointedOfficers.map(officer => (
          <div key={officer.id} className="officer-card selected glass" style={{ border: officer.loyalty < 30 ? '2px solid #ef4444' : '1px solid rgba(255,255,255,0.1)' }}>
            <div className="officer-type">{officer.type}</div>
            <div className="officer-name">{officer.name}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>
              {officer.background} • {officer.homeState}
            </div>

            <div className="officer-stats">
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', marginBottom: '0.2rem' }}>
                  <span style={{ color: officer.loyalty < 30 ? '#ef4444' : 'white' }}>LOYALTY THRESHOLD</span>
                  <span>{officer.loyalty}%</span>
                </div>
                <div className="stat-mini-bar"><div className="stat-mini-fill" style={{ width: `${officer.loyalty}%`, background: officer.loyalty < 30 ? '#ef4444' : '#10b981' }}></div></div>
              </div>
            </div>

            <button 
              className="role-btn active" 
              style={{ fontSize: '0.7rem', background: 'rgba(239, 68, 68, 0.2)', borderColor: '#ef4444' }}
              onClick={() => setSelectedForOrder(officer)}
            >
              ⚠️ CLANDESTINE ORDER
            </button>
          </div>
        ))}
      </div>

      {/* Illegal Orders Modal/Overlay */}
      {selectedForOrder && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
          <div className="creation-card" style={{ maxWidth: '500px', border: '1px solid #ef4444' }}>
            <h2 style={{ color: '#ef4444' }}>Clandestine Orders: {selectedForOrder.name}</h2>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '2rem' }}>
              Issuing illegal orders will permanently decrease this officer's loyalty. If it hits 0, they will betray you.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
              {IllegalOrders.map(order => (
                <button 
                  key={order.id} 
                  className="role-btn active" 
                  style={{ textAlign: 'left', padding: '1rem' }}
                  onClick={() => { onIllegalOrder(selectedForOrder.id, order.id); setSelectedForOrder(null); }}
                >
                  <div style={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{order.label}</span>
                    <span style={{ color: '#ef4444', fontSize: '0.7rem' }}>{order.cost}</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{order.desc}</div>
                </button>
              ))}
            </div>
            <button className="confirm-btn" style={{ background: 'none', border: 'none', color: 'white', marginTop: '1.5rem' }} onClick={() => setSelectedForOrder(null)}>ABORT ORDER</button>
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <button className="confirm-btn" onClick={onConfirm}>Return to Dashboard</button>
      </div>
    </div>
  );
};

export default Cabinet;
