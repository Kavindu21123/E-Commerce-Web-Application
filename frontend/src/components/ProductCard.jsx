import React from 'react';

export default function ProductCard({ product, role, onClick, onEdit, onDelete }) {
  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x200.png?text=No+Image'; // fallback
  };

  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '10px',
        padding: '10px',
        textAlign: 'center',
        cursor: 'pointer'
      }}
      onClick={() => onClick(product)}
    >
      <img
        src={product.image || 'https://via.placeholder.com/300x200.png?text=No+Image'}
        alt={product.name}
        onError={handleImageError}
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      <h3>{product.name}</h3>
      <h3>${product.price}</h3>

      {role === 'admin' && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(product);
            }}
            style={{
              marginTop: '10px',
              padding: '5px 10px',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              marginLeft: '10px'
            }}
          >
            Edit
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(product._id);
            }}
            style={{
              marginTop: '10px',
              padding: '5px 10px',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              marginLeft: '10px'
            }}
          >
            Remove
          </button>
        </>
      )}
    </div>
  );
}
