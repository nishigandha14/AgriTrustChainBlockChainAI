// ============================================================
// FILE: backend/routes/auth.js
// ROLE: Auth route definitions
// ============================================================
const express = require('express');
const router  = express.Router();
const { register, login, getMe } = require('../controllers/authControllers');
const { protect }                = require('../middleware/auth');

// POST /api/auth/register
router.post('/register', register);

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me  (requires JWT)
router.get('/me', protect, getMe);

module.exports = router;