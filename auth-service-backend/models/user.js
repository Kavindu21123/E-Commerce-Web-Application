const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  phoneNumber: { 
    type: String, 
    required: true },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  pinCode: String,                // <-- New Field
  pinCodeExpire: Date,            // <-- New Field
  isVerified: {
    type: Boolean,
    default: false
  },

  // 👇 Add these two lines here
  verificationToken: String,
  verificationTokenExpire: Date,

  resetToken: String,
  resetTokenExpire: Date

}, {
  timestamps: true // auto adds createdAt and updatedAt
});

module.exports = mongoose.model('User', userSchema);

