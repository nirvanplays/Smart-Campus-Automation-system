import React, { useState, useEffect } from 'react';
import LeaveForm from './LeaveForm';
import LeaveStatus from './LeaveStatus';

const API_BASE = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:3000/api'
  : '/api';

function App() {
  const [activeTab, setActiveTab] = useState('form');
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/leaves`)
      .then(res => res.json())
      .then(data => setLeaves(Array.isArray(data) ? data : []))
      .catch(err => console.error("Failed to fetch leaves", err));
  }, [activeTab]);

  const submitLeave = (newLeave) => {
    fetch(`${API_BASE}/leaves`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLeave)
    })
    .then(res => res.json())
    .then(savedLeave => {
       setLeaves([savedLeave, ...leaves]);
       alert("Leave Application Submitted Successfully!");
       setActiveTab('status');
    })
    .catch(err => {
       console.error("Error submitting leave", err);
       alert("Failed to submit, is the backend running?");
    });
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <h1 style={{ color: '#00c897', textAlign: 'center' }}>📝 Leave Management System</h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0', gap: '10px' }}>
         <button 
           onClick={() => setActiveTab('form')} 
           style={{ 
             padding: '10px 20px', 
             background: activeTab === 'form' ? '#00c897' : '#1a1a3e', 
             color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' 
           }}>
            Apply for Leave
         </button>
         <button 
           onClick={() => setActiveTab('status')} 
           style={{ 
             padding: '10px 20px', 
             background: activeTab === 'status' ? '#00c897' : '#1a1a3e', 
             color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'
           }}>
            Check Status
         </button>
      </div>

      <div style={{ background: '#16213e', padding: '30px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
        {activeTab === 'form' ? (
          <LeaveForm onSubmit={submitLeave} />
        ) : (
          <LeaveStatus leaves={leaves} />
        )}
      </div>
    </div>
  );
}

export default App;
