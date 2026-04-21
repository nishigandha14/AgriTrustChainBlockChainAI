// ============================================================
// FILE: backend/controllers/productController.js
// ROLE: All product CRUD + AI scoring + blockchain storage + QR
//       POST   /api/products          → add product
//       GET    /api/products/my       → farmer's own products
//       GET    /api/products          → all products (consumer)
//       GET    /api/products/:id      → single product
// ============================================================
const QRCode  = require('qrcode');
const Product = require('../models/Product');
const { calculateTrustScore }       = require('../ai/trustScore');
const { storeProductOnBlockchain }  = require('../blockchain/contract');

// ── @desc   Add a new product
// ── @route  POST /api/products
// ── @access Private (farmer only)
const addProduct = async (req, res) => {
  try {
    const { name, cropType, quantity, unit, harvestDate, location, certifications, description } = req.body;

    // Basic validation
    if (!name || !quantity || !harvestDate || !location) {
      return res.status(400).json({ success: false, message: 'Name, quantity, harvestDate and location are required' });
    }

    // Step 1: AI Trust Score calculation
    const { score, reasons } = calculateTrustScore({
      name, cropType, quantity, harvestDate, location, certifications, description
    });

    console.log(`🤖 AI Trust Score for "${name}": ${score}/100`);

    // Step 2: Save product to MongoDB (get _id first)
    const product = await Product.create({
      name,
      cropType: cropType || 'wheat',
      quantity: parseFloat(quantity),
      unit:     unit || 'kg',
      harvestDate,
      location,
      certifications: certifications || '',
      description:    description    || '',
      farmer:      req.user._id,
      farmerName:  req.user.name,
      trustScore:  score,
      trustReasons: reasons,
      status: 'verified',
    });

    // Step 3: Store on blockchain (uses product._id as on-chain ID)
    const blockchainResult = await storeProductOnBlockchain(product);

    // Step 4: Generate QR code string (URL that encodes product ID)
    const qrData   = `agritrustchain://product/${product._id}`;
    const qrCodeUrl = await QRCode.toDataURL(qrData);

    // Step 5: Update product with blockchain + QR data
    product.txHash      = blockchainResult.txHash;
    product.blockNumber = blockchainResult.blockNumber;
    product.isOnChain   = blockchainResult.isOnChain;
    product.qrCodeUrl   = qrCodeUrl;
    await product.save();

    console.log(`✅ Product "${name}" saved | Score: ${score} | Block: ${blockchainResult.blockNumber}`);

    res.status(201).json({
      success: true,
      message: `Product added! Trust Score: ${score}/100`,
      product,
    });

  } catch (error) {
    console.error('Add Product Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to add product: ' + error.message });
  }
};

// ── @desc   Get logged-in farmer's products
// ── @route  GET /api/products/my
// ── @access Private
const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
};

// ── @desc   Get all products (for consumers)
// ── @route  GET /api/products
// ── @access Private
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 }).populate('farmer', 'name email');
    res.status(200).json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
};

// ── @desc   Get single product by ID
// ── @route  GET /api/products/:id
// ── @access Private
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('farmer', 'name email');
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch product' });
  }
};

module.exports = { addProduct, getMyProducts, getAllProducts, getProductById };