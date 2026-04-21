// ============================================================
// FILE: backend/routes/products.js
// ROLE: Product route definitions
// ============================================================
const express = require('express');
const router  = express.Router();
const { addProduct, getMyProducts, getAllProducts, getProductById } = require('../controllers/productControllers');
const { protect } = require('../middleware/auth');

// And change to:
router.post('/',     protect, addProduct);
router.get('/my',   protect, getMyProducts);
router.get('/',     protect, getAllProducts);
router.get('/:id',  getProductById);  // ← NO protect here! Public route!

// POST   /api/products        → add new product
router.post('/', addProduct);

// GET    /api/products/my     → farmer's own list  (must be before /:id)
router.get('/my', getMyProducts);

// GET    /api/products        → all products for consumers
router.get('/', getAllProducts);

// GET    /api/products/:id    → single product by ID
router.get('/:id', getProductById);

module.exports = router;