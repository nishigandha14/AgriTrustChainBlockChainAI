  // ============================================================
  // FILE: backend/server.js
  // ROLE: Main entry point — starts Express server, connects DB
  // ============================================================
  const express = require('express');
  const cors    = require('cors');
  const morgan  = require('morgan');
  require('dotenv').config();

  const connectDB = require('./config/db');

  // Route files
  const authRoutes     = require('./routes/auth');
  const productRoutes  = require('./routes/products');
  const feedbackRoutes = require('./routes/feedback');

  // ── Connect to MongoDB ────────────────────────────────────
  connectDB();

  const app = express();

  // ── Middleware ────────────────────────────────────────────
  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));  // logs every request in terminal

  // ── API Routes ────────────────────────────────────────────
  app.use('/api/auth',     authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/feedback', feedbackRoutes);

  // ── Health check ─────────────────────────────────────────
  app.get('/', (req, res) => {
    res.json({
      success: true,
      message: '🌾 AgriTrustChain API is running',
      version: '1.0.0',
      endpoints: {
        auth:     '/api/auth/register  |  /api/auth/login',
        products: '/api/products  (GET/POST)  |  /api/products/:id',
        feedback: '/api/feedback  (POST)  |  /api/feedback/:productId',
      }
    });
  });

  // ── Global error handler ──────────────────────────────────
  app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err.message);
    res.status(500).json({ success: false, message: 'Internal server error' });
  });

  // ── Start server ──────────────────────────────────────────
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\n🌾 AgriTrustChain Backend running on http://localhost:${PORT}`);
    console.log(`📦 MongoDB: connecting...`);
    console.log(`⛓  Blockchain: ${process.env.BLOCKCHAIN_RPC}\n`);
  });