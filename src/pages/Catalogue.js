import React from 'react';

const products = [
  { id: 1, name: 'Wireless Headphones', price: 1499, emoji: '🎧' },
  { id: 2, name: 'Sneakers', price: 2999, emoji: '👟' },
  { id: 3, name: 'Backpack', price: 999, emoji: '🎒' },
  { id: 4, name: 'Sunglasses', price: 799, emoji: '🕶️' },
  { id: 5, name: 'Watch', price: 3499, emoji: '⌚' },
  { id: 6, name: 'Laptop Stand', price: 1299, emoji: '💻' },
];

function Catalogue({ addToCart }) {
  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ textAlign: 'center' }}>Our Catalogue</h2>
      <div style={gridStyle}>
        {products.map(product => (
          <div key={product.id} style={cardStyle}>
            <div style={{ fontSize: '50px' }}>{product.emoji}</div>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button style={btnStyle} onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const gridStyle = {
  display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px'
};
const cardStyle = {
  border: '1px solid #ddd', borderRadius: '10px',
  padding: '20px', textAlign: 'center'
};

const btnStyle = {
  width: '100%', padding: '12px', backgroundColor: '#2c3e50',
  color: 'white', border: 'none', borderRadius: '6px',
  fontSize: '16px', cursor: 'pointer', marginTop: '10px'
};

export default Catalogue;
