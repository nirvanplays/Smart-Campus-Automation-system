import React, { useState } from 'react';

function LeaveForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    role: 'student',
    startDate: '',
    endDate: '',
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: '', role: 'student', startDate: '', endDate: '', reason: '' });
  };

  const inputStyle = { width: '100%', padding: '10px', margin: '8px 0 20px', background: '#0a0a23', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px' };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Apply For Leave</h2>
      
      <label>Full Name</label>
      <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />

      <label>Role</label>
      <select name="role" value={formData.role} onChange={handleChange} style={inputStyle}>
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
        <option value="staff">Staff</option>
      </select>

      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <label>Start Date</label>
          <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={{ flex: 1 }}>
          <label>End Date</label>
          <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required style={inputStyle} />
        </div>
      </div>

      <label>Reason for Leave</label>
      <textarea name="reason" value={formData.reason} onChange={handleChange} required rows="4" style={{...inputStyle, resize: 'vertical'}} />

      <button type="submit" style={{ width: '100%', padding: '12px', background: 'linear-gradient(135deg, #00c897, #00a878)', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer' }}>
        Submit Application
      </button>
    </form>
  );
}

export default LeaveForm;
