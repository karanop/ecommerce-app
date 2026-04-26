import React, { useState } from 'react';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify(form));
    setSubmitted(true);
  };

  return (
    <div style={formContainer}>
      <h2>Register</h2>
      {submitted ? <p style={{color:'green'}}>✅ Registered successfully!</p> : (
        <form onSubmit={handleSubmit}>
          <input style={inputStyle} name="name" placeholder="Full Name"
            value={form.name} onChange={handleChange} required />
          <input style={inputStyle} name="email" placeholder="Email"
            value={form.email} onChange={handleChange} required />
          <input style={inputStyle} name="password" type="password"
            placeholder="Password" value={form.password}
            onChange={handleChange} required />
          <button style={btnStyle} type="submit">Register</button>
        </form>
      )}
    </div>
  );
}
const formContainer = {
  maxWidth: '400px', margin: '60px auto',
  padding: '30px', border: '1px solid #ddd', borderRadius: '10px'
};
const inputStyle = {
  display: 'block', width: '100%', padding: '10px',
  margin: '10px 0', borderRadius: '6px', border: '1px solid #ccc'
};
const btnStyle = {
  width: '100%', padding: '12px', backgroundColor: '#2c3e50',
  color: 'white', border: 'none', borderRadius: '6px',
  fontSize: '16px', cursor: 'pointer', marginTop: '10px'
};

export default Register;
