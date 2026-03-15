const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorizeRole = require('../middleware/authorizeRole');  // your RBAC middleware

// ✅ Admin-only route (with RBAC)
router.get('/admin-dashboard', auth, authorizeRole('admin'), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.id}! 🎩` });
});

// ✅ Normal user dashboard (accessible by any logged-in user)
router.get('/dashboard', auth, (req, res) => {
  res.json({ message: `Welcome to your dashboard, user ${req.user.id}` });
});

module.exports = router;

