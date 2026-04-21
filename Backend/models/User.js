// ============================================================
// FILE: backend/models/User.js
// ROLE: MongoDB schema for registered users
//       Passwords are hashed with bcrypt before saving
// ============================================================
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [4, 'Password must be at least 4 characters'],
      select: false, // never return password in queries
    },
    role: {
      type: String,
      enum: ['farmer', 'consumer', 'distributor', 'admin'],
      default: 'consumer',
    },
    // Farmer-specific fields
    farmLocation: { type: String, default: '' },
    phone:        { type: String, default: '' },
    isVerified:   { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ── Hash password before saving ───────────────────────────
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt    = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ── Method to compare passwords at login ─────────────────
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);