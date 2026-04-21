// ============================================================
// FILE: backend/controllers/feedbackController.js
// ROLE: Submit and fetch product reviews
//       POST /api/feedback
//       GET  /api/feedback/:productId
// ============================================================
const Feedback = require('../models/Feedback');
const Product  = require('../models/Product');

// ── @desc   Submit feedback for a product
// ── @route  POST /api/feedback
// ── @access Private (consumer)
const submitFeedback = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId || !rating || !comment) {
      return res.status(400).json({ success: false, message: 'productId, rating and comment are required' });
    }

    // Check product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check if user already reviewed this product
    const existing = await Feedback.findOne({ product: productId, user: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this product' });
    }

    const feedback = await Feedback.create({
      product:  productId,
      user:     req.user._id,
      userName: req.user.name,
      rating:   parseInt(rating),
      comment,
    });

    res.status(201).json({ success: true, message: 'Feedback submitted successfully', feedback });

  } catch (error) {
    console.error('Feedback Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to submit feedback' });
  }
};

// ── @desc   Get all feedback for a product
// ── @route  GET /api/feedback/:productId
// ── @access Private
const getFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ product: req.params.productId }).sort({ createdAt: -1 });

    // Calculate average rating
    const avgRating = feedback.length
      ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
      : 0;

    res.status(200).json({
      success: true,
      count: feedback.length,
      avgRating: parseFloat(avgRating),
      feedback,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch feedback' });
  }
};

module.exports = { submitFeedback, getFeedback };