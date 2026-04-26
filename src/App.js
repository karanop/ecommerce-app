import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Catalogue from './pages/Catalogue';
import Cart from './pages/Cart';
import Contact from './pages/Contact';
import About from './pages/About';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <BrowserRouter>
      <nav style={styles.nav}>
        <span style={styles.logo}>🛒 ShopEasy</span>
        <div>
          <Link style={styles.link} to="/">Home</Link>
          <Link style={styles.link} to="/register">Register</Link>
          <Link style={styles.link} to="/login">Login</Link>
          <Link style={styles.link} to="/catalogue">Catalogue</Link>
          <Link style={styles.link} to="/cart">Cart ({cart.length})</Link>
          <Link style={styles.link} to="/contact">Contact</Link>
          <Link style={styles.link} to="/about">About</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/catalogue" element={<Catalogue addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

const styles = {
  nav: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: '#2c3e50',
    padding: '10px 30px'
  },
  logo: { color: 'white', fontSize: '22px', fontWeight: 'bold' },
  link: { color: 'white', margin: '0 10px', textDecoration: 'none' }
};

export default App;