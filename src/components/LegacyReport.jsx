import React from 'react';

const LegacyReport = ({ score, stats, onRestart, causeOfDeath }) => {
  const getGrade = (s) => {
    if (s > 1000) return { label: 'A+', color: '#10b981', text: 'Statesman Extraordinaire' };
    if (s > 800) return { label: 'A', color: '#10b981', text: 'Visionary Leader' };
    if (s > 600) return { label: 'B', color: '#3b82f6', text: 'Effective Administrator' };
    if (s > 400) return { label: 'C', color: '#f59e0b', text: 'Status Quo Politician' };
    if (s > 200) return { label: 'D', color: '#f97316', text: 'Controversial Tenure' };
    return { label: 'F', color: '#ef4444', text: 'Disastrous Legacy' };
  };

  const grade = getGrade(score);

  return (
    <div className="cabinet-container" style={{ textAlign: 'center' }}>
      <div style={{ 
        maxWidth: '700px', 
        margin: '0 auto', 
        padding: '3rem', 
        background: 'var(--card-bg)', 
        borderRadius: '40px',
        border: `2px solid ${grade.color}`,
        boxShadow: `0 0 50px ${grade.color}22`
      }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>
          FINAL LEGACY REPORT
        </div>
        
        <h1 style={{ fontSize: '4rem', color: grade.color, marginBottom: '0.5rem' }}>
          {grade.label}
        </h1>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
          {grade.text}
        </div>

        <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
          {causeOfDeath ? `Your story ends here: ${causeOfDeath}` : "Your term has concluded."} 
          <br />
          You leave behind a complex history that will be debated for generations.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>TOTAL LEGACY POINTS</div>
            <div style={{ fontSize: '1.8rem', fontWeight: '900' }}>{Math.round(score)}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>FINAL POPULARITY</div>
            <div style={{ fontSize: '1.8rem', fontWeight: '900' }}>{Math.round(stats.popularity)}%</div>
          </div>
        </div>

        <div style={{ textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>POST-TERM ANALYSIS</div>
          <ul style={{ fontSize: '0.9rem', color: 'var(--text-main)', paddingLeft: '1.2rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>Economy: {stats.economy > 60 ? 'Booming development' : 'Stagnant growth'}</li>
            <li style={{ marginBottom: '0.5rem' }}>Integrity: {stats.corruption < 20 ? 'Clean administration' : 'Marred by scandals'}</li>
            <li style={{ marginBottom: '0.5rem' }}>Stability: {stats.lawOrder > 60 ? 'Era of peace' : 'Civil unrest and strife'}</li>
          </ul>
        </div>

        <button 
          className="confirm-btn" 
          style={{ background: grade.color }}
          onClick={onRestart}
        >
          Begin New Career
        </button>
      </div>
    </div>
  );
};

export default LegacyReport;
