// ============================================================
// FILE: backend/blockchain/contract.js
// ROLE: Connects backend to the deployed Solidity smart contract
//       Uses ethers.js v5 to call storeProduct() on Ganache
// ============================================================
const { ethers } = require('ethers');
require('dotenv').config();

// ── ABI — must match your deployed AgriTrust.sol ──────────
// This is the ABI of only the functions we use in backend
const ABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "_productId",  "type": "string" },
      { "internalType": "string", "name": "_name",       "type": "string" },
      { "internalType": "string", "name": "_farmerName", "type": "string" },
      { "internalType": "uint256","name": "_trustScore", "type": "uint256" },
      { "internalType": "string", "name": "_location",   "type": "string" },
      { "internalType": "string", "name": "_cropType",   "type": "string" }
    ],
    "name": "storeProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "string", "name": "_productId", "type": "string" }],
    "name": "getProduct",
    "outputs": [
      { "internalType": "string",  "name": "", "type": "string"  },
      { "internalType": "string",  "name": "", "type": "string"  },
      { "internalType": "string",  "name": "", "type": "string"  },
      { "internalType": "uint256", "name": "", "type": "uint256" },
      { "internalType": "string",  "name": "", "type": "string"  },
      { "internalType": "string",  "name": "", "type": "string"  },
      { "internalType": "uint256", "name": "", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

/**
 * storeProductOnBlockchain
 * Sends a transaction to the smart contract to record a product
 * Returns txHash and blockNumber on success
 */
const storeProductOnBlockchain = async (product) => {
  // If no contract address configured yet, return mock data
  // This lets the app work even before blockchain is set up
  if (
    !process.env.CONTRACT_ADDRESS ||
    process.env.CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000' ||
    !process.env.PRIVATE_KEY ||
    process.env.PRIVATE_KEY === '0xYOUR_GANACHE_PRIVATE_KEY_HERE'
  ) {
    console.log('⚠  Blockchain not configured — using mock TX data');
    return {
      txHash:      '0x' + Math.random().toString(16).substr(2, 64).padEnd(64, '0'),
      blockNumber: Math.floor(Math.random() * 9000) + 1000,
      isOnChain:   false,
    };
  }

  try {
    const provider = new ethers.providers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC);
    const wallet   = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, ABI, wallet);

    console.log(`⛓  Storing product ${product._id} on blockchain...`);

    const tx = await contract.storeProduct(
      product._id.toString(),
      product.name,
      product.farmerName,
      product.trustScore,
      product.location,
      product.cropType
    );

    const receipt = await tx.wait(); // wait for mining

    console.log(`✅ Blockchain TX confirmed: ${receipt.transactionHash}`);

    return {
      txHash:      receipt.transactionHash,
      blockNumber: receipt.blockNumber,
      isOnChain:   true,
    };
  } catch (error) {
    console.error('❌ Blockchain error:', error.message);
    // Don't crash the app — fallback to mock
    return {
      txHash:      '0x' + Math.random().toString(16).substr(2, 64).padEnd(64, '0'),
      blockNumber: Math.floor(Math.random() * 9000) + 1000,
      isOnChain:   false,
    };
  }
};

/**
 * getProductFromBlockchain
 * Reads product data directly from the smart contract
 */
const getProductFromBlockchain = async (productId) => {
  if (
    !process.env.CONTRACT_ADDRESS ||
    process.env.CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000'
  ) {
    return null;
  }

  try {
    const provider = new ethers.providers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC);
    const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, ABI, provider);
    const data     = await contract.getProduct(productId);
    return {
      productId:   data[0],
      name:        data[1],
      farmerName:  data[2],
      trustScore:  data[3].toNumber(),
      location:    data[4],
      cropType:    data[5],
      timestamp:   data[6].toNumber(),
    };
  } catch (error) {
    console.error('❌ Blockchain read error:', error.message);
    return null;
  }
};

module.exports = { storeProductOnBlockchain, getProductFromBlockchain };