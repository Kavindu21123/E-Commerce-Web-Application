import React, { useEffect, useState } from 'react';

export default function EditProductModal({ product, onSave, onClose }) {
  const [editedProduct, setEditedProduct] = useState({ ...product });

  useEffect(() => {
    setEditedProduct({ ...product });
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(editedProduct);
  };

  return (
    <div style={backdropStyle}>
      <div style={modalStyle}>
        <h2 style={titleStyle}>Edit Product</h2>

        <label style={labelStyle}>Name:</label>
        <input
          type="text"
          name="name"
          value={editedProduct.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <label style={labelStyle}>Price:</label>
        <input
          type="number"
          name="price"
          value={editedProduct.price}
          onChange={handleChange}
          style={inputStyle}
        />

        <label style={labelStyle}>Stock:</label>
        <input
          type="number"
          name="stock"
          value={editedProduct.stock}
          onChange={handleChange}
          style={inputStyle}
        />

        <label style={labelStyle}>Image URL:</label>
        <input
          type="text"
          name="image"
          value={editedProduct.image}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={buttonContainerStyle}>
          <button onClick={handleSave} style={saveButtonStyle}>Save</button>
          <button onClick={onClose} style={cancelButtonStyle}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// Inline styles
const backdropStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: '#fff',
  padding: '24px',
  borderRadius: '8px',
  width: '400px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
  display: 'flex',
  flexDirection: 'column',
};

const titleStyle = {
  marginBottom: '16px',
  fontSize: '20px',
  fontWeight: 'bold',
};

const labelStyle = {
  marginBottom: '4px',
  fontWeight: '500',
};

const inputStyle = {
  marginBottom: '12px',
  padding: '8px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '14px',
};

const buttonContainerStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  marginTop: '16px',
};

const saveButtonStyle = {
  padding: '8px 16px',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const cancelButtonStyle = {
  padding: '8px 16px',
  backgroundColor: '#ccc',
  color: '#333',
  border: 'none',
  borderRadius: '4px',
  marginLeft: '8px',
  cursor: 'pointer',
};
