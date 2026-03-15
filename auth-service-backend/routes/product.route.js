// routes/products.js
const express = require('express');
const router = express.Router();
const Product = require('../models/product.model');
//const { authenticateToken } = require('../middleware/auth');
const authorizeRoles = require('../middleware/authorizeRole');
const authenticateToken = require('../middleware/authenticateToken');


// Add a new product (admin only)
router.post('/add', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { name, description, price, image, stock } = req.body;

    console.log("Incoming product data:", { name, description, price, image, stock });

    const newProduct = new Product({ 
  name,
  description,
  price: Number(price),
  image,
  stock: Number(stock)
});

    await newProduct.save();
    res.status(201).json({ message: 'Product added', product: newProduct });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add product' });
  }
});

// Update a product by ID (admin only)
router.put('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product updated', product: updatedProduct });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});


// DELETE a product by ID (admin only)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted', id: deletedProduct._id });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});


// Get all products (public or user)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

module.exports = router;
