const hre = require("hardhat");

async function main() {
  console.log("Deploying AgriTrust contract...");
  
  const AgriTrust = await hre.ethers.getContractFactory("AgriTrust");
  const contract  = await AgriTrust.deploy();
  
  await contract.deployed();
  
  console.log("AgriTrust deployed to:", contract.address);
  console.log("Copy this address into backend/.env as CONTRACT_ADDRESS");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });