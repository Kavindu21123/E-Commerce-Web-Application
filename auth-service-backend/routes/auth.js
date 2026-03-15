const authMiddleware = require('../middleware/auth');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail'); 
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const User = require('../models/user');
const logAction = require('../utils/logger');  
const sendSMS = require('../utils/sendSMS');  
const formatPhoneNumber = require('../utils/formatPhoneNumber');
const adminMiddleware = require('../middleware/admin');


router.post('/register', [
  body('username').notEmpty().withMessage('Username is required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { username, email, phoneNumber, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already registered' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const formattedPhoneNumber = formatPhoneNumber(phoneNumber);


    const newUser = new User({
  username,
  email,
  phoneNumber: formattedPhoneNumber,
  password: hashedPassword,
  role: 'user',  // 🔒 Always assign 'user' role
  verificationToken,
  verificationTokenExpire: Date.now() + 3600000
});


    await newUser.save();

    const verificationLink = `http://localhost:5000/api/verify-email/${verificationToken}`;
    await sendEmail(
      newUser.email,
      'Verify Your Email',
      `Click the following link to verify your email: <a href="${verificationLink}">${verificationLink}</a>`
    );

    logAction('REGISTER', newUser._id, 'User registered and verification email sent');

    res.status(201).json({
      message: 'User registered successfully. Please check your email to verify your account.'
    });
      

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});



router.post('/login', [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    if (!user.isVerified) {
      return res.status(401).json({ error: 'Please verify your email first' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    const accessToken = jwt.sign(
  { id: user._id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
);

const refreshToken = jwt.sign(
  { id: user._id, email: user.email, role: user.role },
  process.env.JWT_REFRESH_SECRET,
  { expiresIn: '7d' }
);


    logAction('LOGIN', user._id, 'User logged in successfully');

    res.json({ accessToken, refreshToken,role: user.role });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});


router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetToken = resetToken;
    user.resetTokenExpire = Date.now() + 15 * 60 * 1000;

    //  Generate 4-digit PIN
    const pinCode = Math.floor(1000 + Math.random() * 9000).toString();
    user.pinCode = pinCode;
    user.pinCodeExpire = Date.now() + 15 * 60 * 1000; // valid for 15 minutes
    console.log(`Generated PIN for ${user.phoneNumber}: ${pinCode}`);
    
      await sendSMS(
      user.phoneNumber, 
        `Your password reset PIN is: ${pinCode}`
      );

    await user.save();

    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    const html = `
      <h3>Reset Your Password</h3>
      <p>Click the link below to reset your password. This link is valid for 15 minutes:</p>
      <a href="${resetLink}">${resetLink}</a>
    `;

    await sendEmail(user.email, 'Password Reset Request', html);

    //  Simulate sending SMS with the PIN
    console.log(`Sending SMS to ${user.phoneNumber}: Your password reset PIN is ${pinCode}`);

    logAction('PASSWORD_RESET_REQUEST', user._id, 'Password reset link and PIN sent');

    res.json({ message: 'Reset link and PIN sent to your email and phone' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});


router.post('/reset-password/:token', async (req, res) => {
  const { token } = req.params;
  const { password, pinCode } = req.body;  // <-- Expect pinCode from client

  try {
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpire: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    // Check if pinCode is provided and valid
    if (!pinCode) {
      return res.status(400).json({ message: 'PIN code is required' });
    }

    if (user.pinCode !== pinCode || !user.pinCodeExpire || user.pinCodeExpire < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired PIN code' });
    }

    // PIN is valid, update password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // Clear reset token and pin code fields
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;
    user.pinCode = undefined;
    user.pinCodeExpire = undefined;

    await user.save();

    logAction('PASSWORD_RESET_SUCCESS', user._id, 'Password reset completed with PIN verification');

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});



router.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: `Hello, your user ID is ${req.user.id}` });
});


router.get('/verify-email/:token', async (req, res) => {
  const { token } = req.params;

  try {
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpire: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired verification token' });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpire = undefined;
    await user.save();

    logAction('EMAIL_VERIFIED', user._id, 'Email verification completed');

    res.json({ message: 'Email verified successfully 🎉' });
  } catch (err) {
    console.error(err);
    res.redirect('http://localhost:5173/verified');

  }
});

// Example protected admin route
router.get('/admin/dashboard', authMiddleware, adminMiddleware, (req, res) => {
  res.json({ message: 'Welcome to the admin dashboard!' });
});


module.exports = router;

