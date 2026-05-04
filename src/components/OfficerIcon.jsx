import React from 'react';

const OfficerIcon = ({ officer }) => {
  const getStatusColor = () => {
    if (officer.leaked) return '#ef4444'; // Red for leaked
    if (officer.loyalty < 40) return '#f59e0b'; // Orange for suspicious
    return '#10b981'; // Green for loyal
  };

  const getStatusEmoji = () => {
    if (officer.leaked) return '🤐';
    if (officer.loyalty < 40) return '🤨';
    return '👤';
  };

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '0.8rem', 
      padding: '0.5rem', 
      background: 'rgba(255,255,255,0.03)', 
      borderRadius: '8px',
      border: `1px solid ${officer.leaked ? '#ef4444' : 'var(--glass-border)'}`,
      transition: 'all 0.3s ease'
    }}>
      <div style={{ 
        width: '32px', 
        height: '32px', 
        borderRadius: '50%', 
        background: 'var(--sidebar-bg)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        fontSize: '1rem',
        border: `2px solid ${getStatusColor()}`
      }}>
        {getStatusEmoji()}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {officer.name}
        </div>
        <div style={{ display: 'flex', gap: '2px', marginTop: '2px' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ 
              width: '12px', 
              height: '3px', 
              borderRadius: '2px', 
              background: i <= Math.ceil(officer.loyalty / 33) ? getStatusColor() : 'rgba(255,255,255,0.1)' 
            }}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfficerIcon;
