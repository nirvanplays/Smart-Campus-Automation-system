import React from 'react';

function Vote({ poll, onVote }) {
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>{poll.title}</h2>
      {poll.description && <p style={{ color: '#a0a0c0' }}>{poll.description}</p>}
      
      <div style={{ display: 'grid', gap: '10px', marginTop: '20px' }}>
        {poll.options.map((opt, idx) => (
          <button 
            key={idx} 
            onClick={() => onVote(poll._id, idx)}
            style={{ 
              padding: '12px', background: '#1a1a3e', color: '#fff', 
              border: '1px solid #0f3460', borderRadius: '4px', cursor: 'pointer',
              textAlign: 'left', fontWeight: 'bold'
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Vote;
