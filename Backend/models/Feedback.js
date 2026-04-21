// ============================================================
// FILE: backend/models/Feedback.js
// ROLE: MongoDB schema for consumer product reviews
// ============================================================
const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      required: [true, 'Comment is required'],
      trim: true,
      maxlength: [500, 'Comment too long'],
    },
  },
  { timestamps: true }
);

// One review per user per product
FeedbackSchema.index({ product: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Feedback', FeedbackSchema);