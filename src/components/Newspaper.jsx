import React from 'react';

const Newspaper = ({ headlines, realWorldNews, column, onContinue }) => {
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="cabinet-container" style={{ 
      background: '#f4f1ea', 
      color: '#1a1a1a', 
      fontFamily: '"Times New Roman", Times, serif',
      padding: '2rem',
      boxShadow: '0 0 40px rgba(0,0,0,0.5)',
      maxHeight: '90vh',
      overflowY: 'auto'
    }}>
      {/* Header */}
      <div style={{ 
        borderBottom: '4px double #1a1a1a', 
        paddingBottom: '1rem', 
        marginBottom: '2rem', 
        textAlign: 'center' 
      }}>
        <div style={{ fontSize: '4rem', fontWeight: '900', letterSpacing: '2px' }}>THE REPUBLIC TIMES</div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          fontSize: '0.9rem', 
          fontWeight: 'bold',
          marginTop: '0.5rem',
          borderTop: '1px solid #1a1a1a',
          paddingTop: '0.3rem'
        }}>
          <span>Vol. LXVIII — No. 124</span>
          <span>NEW DELHI, {date}</span>
          <span>PRICE: ₹5.00</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          {headlines.map((hl, i) => (
            <div key={i} style={{ marginBottom: '2.5rem', borderBottom: i === 0 ? '1px solid #ddd' : 'none', paddingBottom: i === 0 ? '2rem' : '0' }}>
              <h1 style={{ 
                fontSize: i === 0 ? '3rem' : '2rem', 
                lineHeight: '1.1', 
                marginBottom: '1rem',
                fontWeight: '900',
                textTransform: 'uppercase'
              }}>
                {hl}
              </h1>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#333' }}>
                In a stunning turn of events that has left the capital buzzing, the administration made a decisive move today that could redefine the political landscape...
              </p>
            </div>
          ))}

          {/* Real World News Section */}
          {realWorldNews && realWorldNews.length > 0 && (
            <div style={{ marginTop: '3rem', borderTop: '4px solid #1a1a1a', paddingTop: '1rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '900', letterSpacing: '1px', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Global Briefing: Top Stories from the Republic
              </div>
              {realWorldNews.map((news, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '900', color: '#777' }}>{i + 1}</span>
                  <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>{news}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Opinion Column */}
        <div style={{ borderLeft: '1px solid #1a1a1a', paddingLeft: '1.5rem' }}>
          <div style={{ 
            background: '#1a1a1a', 
            color: 'white', 
            padding: '0.4rem', 
            textAlign: 'center', 
            fontWeight: 'bold', 
            fontSize: '0.8rem',
            marginBottom: '1rem'
          }}>
            OPINION: THE GADFLY
          </div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontStyle: 'italic' }}>
            {column ? column.title : 'A Quiet Day in the Lobbies'}
          </h3>
          <p style={{ fontSize: '1rem', lineHeight: '1.5', color: '#222' }}>
            {column ? column.text : 'The corridors of power remain unusually silent today. One wonders if it is the calm before a storm...'}
          </p>
          <div style={{ marginTop: '1.5rem', fontWeight: 'bold', fontSize: '0.8rem', textAlign: 'right' }}>
            — R.K. Laxman Jr.
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '3rem', borderTop: '2px solid #1a1a1a', paddingTop: '2rem' }}>
        <button 
          className="confirm-btn" 
          style={{ 
            background: '#1a1a1a', 
            color: 'white', 
            borderRadius: '0', 
            width: 'auto', 
            padding: '1rem 4rem',
            fontFamily: 'serif',
            fontSize: '1.2rem'
          }}
          onClick={onContinue}
        >
          READ NEXT EDITION ➔
        </button>
      </div>
    </div>
  );
};

export default Newspaper;
