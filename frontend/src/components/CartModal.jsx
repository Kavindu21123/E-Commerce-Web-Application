// CartModal.jsx

import React from 'react';

export default function CartModal({ isOpen, onClose, cartItems, onRemoveFromCart, setCartItems }) {
  //if (!isOpen) return null;

  // Total price calculation
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleConfirmOrder = async () => {
  const token = localStorage.getItem('accessToken');
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  try {
    const res = await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ products: cartItems, total })
    });

    const data = await res.json();

    if (res.ok) {
      alert('Order confirmed!');
      onClose();         // Close modal
      setCartItems([]);  // Empty cart (you can pass setCartItems as a prop)
    } else {
      alert(data.message || 'Order failed');
    }
  } catch (err) {
    console.error('Error confirming order:', err);
    alert('Server error');
  }
};


  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '10px',
          width: '400px',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}
      >
        <h2>🛒 Your Cart</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cartItems.map((item, index) => (
              <li
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px',
                  borderBottom: '1px solid #ccc',
                  paddingBottom: '5px',
                }}
              >
                <div>
                  <strong>{item.name}</strong> <br />
                  Qty: {item.quantity} <br />
                  Price: ${item.price * item.quantity}
                </div>
                <button
                  onClick={() => onRemoveFromCart(item._id)}
                  style={{
                    backgroundColor: 'red',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    padding: '5px 10px',
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}

        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button onClick={handleConfirmOrder}>Confirm Order</button>

        <button
          onClick={onClose}
          style={{
            backgroundColor: 'gray',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '5px',
            marginTop: '10px',
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
