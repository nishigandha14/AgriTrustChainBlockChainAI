// ============================================================
// FILE: blockchain/hardhat.config.js
// ROLE: Hardhat config — points to local Ganache network
// ============================================================
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: { enabled: true, runs: 200 }
    }
  },
  networks: {
    // Local Ganache (GUI or CLI)
    ganache: {
      url:      "http://127.0.0.1:7545",
      chainId:  1337,
      // Paste one of your Ganache account private keys here
      accounts: ["0xYOUR_GANACHE_PRIVATE_KEY_HERE"]
    },
    // Ganache CLI uses port 8545 by default
    ganacheCLI: {
      url:     "http://127.0.0.1:8545",
      chainId: 1337,
      accounts: ["0xYOUR_GANACHE_PRIVATE_KEY_HERE"]
    }
  },
  paths: {
    sources:   "./contracts",
    tests:     "./test",
    cache:     "./cache",
    artifacts: "./artifacts"
  }
};