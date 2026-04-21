// ============================================================
// FILE: backend/routes/feedback.js
// ROLE: Feedback route definitions
// ============================================================
const express = require('express');
const router  = express.Router();
const { submitFeedback, getFeedback } = require('../controllers/feedbackController');
const { protect } = require('../middleware/auth');

router.use(protect);

// POST /api/feedback             → submit a review
router.post('/', submitFeedback);

// GET  /api/feedback/:productId  → get reviews for a product
router.get('/:productId', getFeedback);

module.exports = router;