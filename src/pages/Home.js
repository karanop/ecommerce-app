import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '60px' }}>
      <h1>Welcome to ShopEasy 🛍️</h1>
      <p>Your one-stop shop for everything!</p>
      <Link to="/catalogue">
        <button style={btnStyle}>Browse Catalogue</button>
      </Link>
    </div>
  );
}

const btnStyle = {
  padding: '12px 30px', backgroundColor: '#2c3e50',
  color: 'white', border: 'none', borderRadius: '6px',
  fontSize: '16px', cursor: 'pointer', marginTop: '20px'
};

export default Home;
