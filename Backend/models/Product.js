// ============================================================
// FILE: backend/models/Product.js
// ROLE: MongoDB schema for crop batches added by farmers
//       Stores AI trust score + blockchain TX hash
// ============================================================
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    // ── Crop Info ─────────────────────────────────────────
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    cropType: {
      type: String,
      required: [true, 'Crop type is required'],
      enum: ['wheat', 'rice', 'cotton', 'sugarcane', 'tomato', 'onion', 'other'],
      default: 'wheat',
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
    },
    unit: {
      type: String,
      enum: ['kg', 'quintal', 'ton'],
      default: 'kg',
    },
    harvestDate: {
      type: String,
      required: [true, 'Harvest date is required'],
    },
    location: {
      type: String,
      required: [true, 'Farm location is required'],
    },
    certifications: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },

    // ── Farmer Reference ──────────────────────────────────
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    farmerName: {
      type: String,
      required: true,
    },

    // ── AI Trust Score ────────────────────────────────────
    trustScore: {
      type: Number,
      default: 100,
      min: 0,
      max: 100,
    },
    trustReasons: {
      type: [String],
      default: [],
    },

    // ── Blockchain ────────────────────────────────────────
    txHash: {
      type: String,
      default: '',
    },
    blockNumber: {
      type: Number,
      default: 0,
    },
    isOnChain: {
      type: Boolean,
      default: false,
    },

    // ── QR Code ───────────────────────────────────────────
    qrCodeUrl: {
      type: String,
      default: '',
    },

    // ── Status ────────────────────────────────────────────
    status: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'verified',
    },
  },
  { timestamps: true }
);

// Index for fast lookup by farmer
ProductSchema.index({ farmer: 1 });
ProductSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Product', ProductSchema);