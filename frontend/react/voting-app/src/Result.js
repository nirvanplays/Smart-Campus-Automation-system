import React from 'react';

function Result({ poll }) {
  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#00c897' }}>{poll.title} - Live Results</h2>
      <p>Total Votes: <strong>{totalVotes}</strong></p>

      <div style={{ marginTop: '20px' }}>
        {poll.options.map((opt, idx) => {
          const percentage = totalVotes === 0 ? 0 : Math.round((opt.votes / totalVotes) * 100);
          return (
            <div key={idx} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>{opt.label}</span>
                <span>{opt.votes} votes ({percentage}%)</span>
              </div>
              <div style={{ width: '100%', height: '10px', background: '#0a0a23', borderRadius: '5px' }}>
                <div 
                  style={{ 
                    height: '100%', 
                    width: `${percentage}%`, 
                    background: 'linear-gradient(90deg, #e94560, #533483)', 
                    borderRadius: '5px',
                    transition: 'width 0.5s ease-in-out'
                  }} 
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Result;
