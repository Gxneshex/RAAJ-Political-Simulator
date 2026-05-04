import React from 'react';

const StatBar = ({ label, value, icon, colorType = 'normal' }) => {
  const getFillColor = (val) => {
    if (colorType === 'inverted') {
      if (val < 30) return 'var(--stat-high)';
      if (val < 70) return 'var(--stat-mid)';
      return 'var(--stat-low)';
    } else {
      if (val < 30) return 'var(--stat-low)';
      if (val < 70) return 'var(--stat-mid)';
      return 'var(--stat-high)';
    }
  };

  return (
    <div className="stat-item">
      <div className="stat-header">
        <span className="stat-icon">{icon}</span>
        <span>{label}</span>
        <span className="stat-value">{value}%</span>
      </div>
      <div className="stat-track">
        <div 
          className="stat-fill" 
          style={{ 
            width: `${value}%`, 
            backgroundColor: getFillColor(value) 
          }}
        ></div>
      </div>
    </div>
  );
};

export default StatBar;
