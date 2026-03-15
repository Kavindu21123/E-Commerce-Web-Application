const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const authenticate = require('../middleware/auth');

router.post('/', authenticate, async (req, res) => {
  const { products, total } = req.body;
  const { id, email } = req.user;

  console.log('Creating order with:', {
    user: req.user,
    products,
    total,
  });

  try {
    const order = new Order({
      userId: id,
      email,
      products,
      total
    });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    console.error('Order saving error:', error);  // Log the real cause
    res.status(500).json({ message: 'Failed to place order', error });
  }
});


// GET all orders (Admin only)
router.get('/', authenticate, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
});


module.exports = router;
