import { useState } from 'react';

export default function AddProductForm({ onClose, onProductAdded, accessToken }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    imageUrl: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    console.log("Token sent:", accessToken);

    const payload = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      image: formData.imageUrl // ✅ match backend field name
    };
            console.log("Payload sent:", payload);

    const res = await fetch('http://localhost:5000/api/products/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const { product } = await res.json();
      onProductAdded(product);
      onClose();
    } else {
      const errorText = await res.text();
      alert('Failed to add product: ' + errorText);
    }
  } catch (err) {
    console.error('Error:', err);
    alert('Error adding product');
  }
};
;

  return (
    //<div style={{left:'200px',top:'40px'}}>
    <div style={{ background: '#eee', padding: '20px', borderRadius: '8px' }}>
      <h3>Add New Product</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required /><br />
        <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required /><br />
        <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required /><br />
        <input name="stock" type="number" placeholder="Stock" value={formData.stock} onChange={handleChange} required /><br />
        <input name="imageUrl" placeholder="Image URL" value={formData.imageUrl} onChange={handleChange} required /><br />
        <button type="submit">Add Product</button>    
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
   // </div>
  );
}
