import React, { useState } from 'react';

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div style={formContainer}>
      <h2>Contact Us</h2>
      {sent ? <p style={{ color: 'green' }}>✅ Message sent!</p> : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <input style={inputStyle} placeholder="Your Name" required />
          <input style={inputStyle} placeholder="Your Email" required />
          <textarea style={{ ...inputStyle, height: '100px' }}
            placeholder="Your Message" required />
          <button style={btnStyle} type="submit">Send Message</button>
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

export default Contact; 