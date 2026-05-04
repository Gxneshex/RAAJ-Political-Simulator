import React from 'react';

const CinematicEndCard = ({ type, onContinue }) => {
  const configs = {
    death: {
      title: "THE ETERNAL SILENCE",
      subtitle: "Martyr or Victim?",
      description: "A single gunshot, a sudden silence. Your political journey ends not in the assembly, but on the cold pavement. The nation mourns, but the machinery of state moves on without you.",
      color: "#ef4444",
      icon: "💀"
    },
    ousted: {
      title: "THE PEOPLE'S WRATH",
      subtitle: "Removed from Power",
      description: "The crowd at your gates wasn't cheering. A vote of no-confidence was just the final formality. You leave the residence in the back of an unmarked car, as your portraits are taken down from every wall.",
      color: "#f59e0b",
      icon: "🗳️"
    },
    jail: {
      title: "THE IRON BAR",
      subtitle: "Justice at Last?",
      description: "The CBI didn't come for a meeting. The evidence was too loud to ignore. From the Prime Minister's residence to Tihar Jail—the path was shorter than you ever imagined.",
      color: "#6366f1",
      icon: "⚖️"
    },
    election: {
      title: "THE FINAL VERDICT",
      subtitle: "The People Have Spoken",
      description: "The results are in. The ballot boxes have revealed the true weight of your governance. Whether in victory or defeat, your scheduled term has reached its historic conclusion.",
      color: "#10b981",
      icon: "🖋️"
    }
  };

  const config = configs[type] || configs.election;

  return (
    <div className="cabinet-container" style={{ 
      background: 'black', 
      color: 'white', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
      animation: 'fadeIn 2s ease'
    }}>
      <div style={{ fontSize: '6rem', marginBottom: '2rem', animation: 'float 4s infinite ease-in-out' }}>
        {config.icon}
      </div>

      <h1 style={{ 
        fontSize: '4rem', 
        fontWeight: '900', 
        letterSpacing: '5px', 
        color: config.color,
        marginBottom: '0.5rem',
        textShadow: `0 0 30px ${config.color}55`
      }}>
        {config.title}
      </h1>

      <div style={{ 
        fontSize: '1.5rem', 
        fontWeight: 'bold', 
        color: 'var(--text-dim)', 
        marginBottom: '2rem',
        letterSpacing: '2px'
      }}>
        {config.subtitle}
      </div>

      <p style={{ 
        maxWidth: '600px', 
        fontSize: '1.2rem', 
        lineHeight: '1.8', 
        color: 'var(--text-main)', 
        marginBottom: '3rem',
        fontStyle: 'italic',
        opacity: 0.8
      }}>
        "{config.description}"
      </p>

      <button 
        className="confirm-btn" 
        style={{ 
          background: 'none', 
          border: `2px solid ${config.color}`, 
          color: config.color,
          width: 'auto',
          padding: '1rem 3rem',
          fontSize: '1.1rem',
          fontWeight: '900',
          letterSpacing: '2px',
          transition: 'all 0.3s ease'
        }}
        onClick={onContinue}
      >
        VIEW HISTORICAL LEGACY
      </button>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes float { 
          0%, 100% { transform: translateY(0); } 
          50% { transform: translateY(-20px); } 
        }
        .confirm-btn:hover {
          background: ${config.color} !important;
          color: black !important;
          box-shadow: 0 0 40px ${config.color}77;
        }
      `}</style>
    </div>
  );
};

export default CinematicEndCard;
