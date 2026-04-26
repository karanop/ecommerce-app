import React from 'react';

function Cart({ cart, setCart }) {
  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '30px' }}>
      <h2>Your Cart 🛒</h2>
      {cart.length === 0 ? <p>Your cart is empty!</p> : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={itemStyle}>
              <span>{item.emoji} {item.name}</span>
              <span>₹{item.price}</span>
              <button onClick={() => removeItem(index)}
                style={{ color: 'red', cursor: 'pointer' }}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button style={btnStyle}>Proceed to Checkout</button>
        </>
      )}
    </div>
  );
}

const itemStyle = {
  display: 'flex', justifyContent: 'space-between',
  padding: '10px', borderBottom: '1px solid #eee'
};

const btnStyle = {
  width: '100%', padding: '12px', backgroundColor: '#2c3e50',
  color: 'white', border: 'none', borderRadius: '6px',
  fontSize: '16px', cursor: 'pointer', marginTop: '10px'
};

export default Cart;