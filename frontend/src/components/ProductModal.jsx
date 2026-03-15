import React, { useState } from 'react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  if (!product) return null;

  const handleAdd = () => {
  if (onAddToCart) {
    onAddToCart(product);
  }
  onClose(); // close modal
};


  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 999,
      display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
      <div style={{
        backgroundColor: '#fff', padding: '20px', borderRadius: '10px',
        width: '400px', position: 'relative'
      }}>
        <h2>{product.name}</h2>
        <img
          src={product.image}
          //alt={product.name}
          style={{ width: '100%', height: '250px', objectFit: 'cover' }}
        />
        <p><strong>Description:</strong> {product.description}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <p><strong>Stock:</strong> {product.stock} Items</p>
        
      <button onClick={handleAdd}>Add to Cart</button>

        <button onClick={onClose} style={{
          position: 'absolute', top: '10px', right: '10px',
          background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer'
        }}>✖</button>
      </div>
    </div>
  );
}
