import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser && savedUser.email === form.email
        && savedUser.password === form.password) {
      navigate('/catalogue');
    } else {
      setError('❌ Invalid credentials!');
    }
  };

  return (
    <div style={formContainer}>
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} name="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        <input style={inputStyle} name="password" type="password"
          placeholder="Password" value={form.password}
          onChange={handleChange} required />
        <button style={btnStyle} type="submit">Login</button>
      </form>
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

export default Login;