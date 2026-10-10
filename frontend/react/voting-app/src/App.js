import React, { useState, useEffect } from 'react';
import Vote from './Vote';
import Result from './Result';

const API_BASE = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:3000/api'
  : '/api';

function App() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/votes`)
      .then(res => res.json())
      .then(data => {
        setPolls(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch polls", err);
        setLoading(false);
      });
  }, []);

  const handleVote = (pollId, optionIndex) => {
    fetch(`${API_BASE}/votes/${pollId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionIndex })
    })
      .then(res => res.json())
      .then(updatedPoll => {
        setPolls(polls.map(p => p._id === updatedPoll._id ? updatedPoll : p));
        alert("Vote registered successfully!");
      });
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <h1 style={{ color: '#e94560', textAlign: 'center' }}>🗳️ Smart Campus Voting</h1>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
         <button onClick={() => setShowResults(!showResults)} style={{ padding: '10px 20px', background: '#0f3460', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {showResults ? 'Hide Results' : 'Show Live Results'}
         </button>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading active polls...</p>
      ) : polls.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#a0a0c0' }}>No active polls found.</p>
      ) : (
        polls.map(poll => (
          <div key={poll._id} style={{ background: '#16213e', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            {showResults ? <Result poll={poll} /> : <Vote poll={poll} onVote={handleVote} />}
          </div>
        ))
      )}
    </div>
  );
}

export default App;
