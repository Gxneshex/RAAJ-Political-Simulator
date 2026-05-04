import React from 'react';

const EventCard = ({ event, onChoice }) => {
  if (!event) return null;

  // Safety check for choices
  const choices = event.choices || [];

  return (
    <div className="creation-card glass fade-in" style={{ maxWidth: '700px', animation: 'scaleUp 0.5s ease-out' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1.5rem',
        borderBottom: '1px solid var(--glass-border)',
        paddingBottom: '1rem'
      }}>
        <span style={{ 
          background: 'var(--accent-color)', 
          color: 'var(--primary-bg)', 
          padding: '0.2rem 0.8rem', 
          borderRadius: '4px', 
          fontSize: '0.75rem', 
          fontWeight: '900' 
        }}>
          URGENT EVENT
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>ID: #{event.id}</span>
      </div>

      <h1 style={{ fontSize: '2rem', textAlign: 'left', marginBottom: '1rem', background: 'none', WebkitTextFillColor: 'white' }}>
        {event.title}
      </h1>
      
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-main)', marginBottom: '2rem' }}>
        {event.description}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {choices.length > 0 ? (
          choices.map((choice, index) => (
            <button
              key={index}
              className="role-btn glass"
              style={{ 
                textAlign: 'left', 
                padding: '1.5rem', 
                display: 'flex', 
                flexDirection: 'column',
                gap: '0.5rem',
                height: 'auto',
                border: '1px solid var(--glass-border)',
              }}
              onClick={() => onChoice(choice)}
            >
              <span style={{ fontSize: '1.1rem', fontWeight: '700' }}>{choice.text}</span>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                {choice.impact && Object.entries(choice.impact).map(([stat, val]) => (
                  <span key={stat} style={{ 
                    fontSize: '0.7rem', 
                    color: val >= 0 ? '#10b981' : '#ef4444',
                    fontWeight: 'bold'
                  }}>
                    {stat.toUpperCase()} {val >= 0 ? `+${val}` : val}
                  </span>
                ))}
              </div>
            </button>
          ))
        ) : (
          <button className="confirm-btn premium-btn" onClick={() => onChoice({ text: "Acknowledge", impact: event.impact || {} })}>
            ACKNOWLEDGE
          </button>
        )}
      </div>
    </div>
  );
};

export default EventCard;
