import React from 'react';

function LeaveStatus({ leaves }) {
  if (leaves.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: '#a0a0c0', padding: '40px 0' }}>
        <h2>No Applications Found</h2>
        <p>You haven't applied for any leave yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Your Applications</h2>
      
      {leaves.map((leave) => (
        <div key={leave.id} style={{ background: '#0a0a23', padding: '16px', borderRadius: '8px', marginBottom: '16px', borderLeft: '4px solid #f5a623' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0' }}>{leave.name} <span style={{ fontSize: '0.8rem', background: '#16213e', padding: '4px 8px', borderRadius: '12px', fontWeight: 'normal', color: '#a0a0c0' }}>{leave.role}</span></h3>
              <p style={{ margin: '0 0 4px 0', fontSize: '0.9rem' }}>
                <strong>Dates:</strong> {leave.startDate} to {leave.endDate}
              </p>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#a0a0c0' }}>
                <strong>Reason:</strong> {leave.reason}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ display: 'inline-block', background: 'rgba(245,166,35,0.15)', color: '#f5a623', padding: '6px 12px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.85rem' }}>
                {leave.status}
              </span>
              <div style={{ fontSize: '0.75rem', color: '#6c6c8a', marginTop: '8px' }}>
                Applied: {leave.dateApplied}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LeaveStatus;
