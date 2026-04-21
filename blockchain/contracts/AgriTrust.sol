// ============================================================
// FILE: blockchain/contracts/AgriTrust.sol
// ROLE: Ethereum smart contract for AgriTrustChain
//       Stores product records permanently on the blockchain
//       Deploy with: npx hardhat run scripts/deploy.js --network ganache
// ============================================================
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract AgriTrust {

    // ── Structs ───────────────────────────────────────────
    struct Product {
        string  productId;
        string  name;
        string  farmerName;
        uint256 trustScore;
        string  location;
        string  cropType;
        uint256 timestamp;
        bool    exists;
    }

    // ── State Variables ───────────────────────────────────
    address public owner;
    uint256 public totalProducts;

    // productId string → Product struct
    mapping(string => Product) private products;

    // Keep a list of all product IDs for enumeration
    string[] public productIds;

    // ── Events ────────────────────────────────────────────
    event ProductStored(
        string  indexed productId,
        string  name,
        string  farmerName,
        uint256 trustScore,
        uint256 timestamp
    );

    event ProductUpdated(
        string  indexed productId,
        uint256 newTrustScore,
        uint256 timestamp
    );

    // ── Modifiers ─────────────────────────────────────────
    modifier onlyOwner() {
        require(msg.sender == owner, "AgriTrust: Only owner can call this");
        _;
    }

    modifier productExists(string memory _productId) {
        require(products[_productId].exists, "AgriTrust: Product not found");
        _;
    }

    // ── Constructor ───────────────────────────────────────
    constructor() {
        owner         = msg.sender;
        totalProducts = 0;
    }

    // ── Functions ─────────────────────────────────────────

    /**
     * @notice Store a new product on the blockchain
     * @param _productId   MongoDB _id of the product
     * @param _name        Product name
     * @param _farmerName  Name of the farmer
     * @param _trustScore  AI-calculated trust score (0-100)
     * @param _location    Farm location
     * @param _cropType    Type of crop
     */
    function storeProduct(
        string memory _productId,
        string memory _name,
        string memory _farmerName,
        uint256       _trustScore,
        string memory _location,
        string memory _cropType
    ) public {
        require(bytes(_productId).length  > 0, "Product ID required");
        require(bytes(_name).length       > 0, "Product name required");
        require(bytes(_farmerName).length > 0, "Farmer name required");
        require(_trustScore <= 100,            "Trust score must be 0-100");
        require(!products[_productId].exists,  "Product already stored");

        products[_productId] = Product({
            productId:   _productId,
            name:        _name,
            farmerName:  _farmerName,
            trustScore:  _trustScore,
            location:    _location,
            cropType:    _cropType,
            timestamp:   block.timestamp,
            exists:      true
        });

        productIds.push(_productId);
        totalProducts++;

        emit ProductStored(_productId, _name, _farmerName, _trustScore, block.timestamp);
    }

    /**
     * @notice Read a product from the blockchain
     * @param _productId The product ID to look up
     * @return productId, name, farmerName, trustScore, location, cropType, timestamp
     */
    function getProduct(string memory _productId)
        public
        view
        productExists(_productId)
        returns (
            string  memory,
            string  memory,
            string  memory,
            uint256,
            string  memory,
            string  memory,
            uint256
        )
    {
        Product memory p = products[_productId];
        return (
            p.productId,
            p.name,
            p.farmerName,
            p.trustScore,
            p.location,
            p.cropType,
            p.timestamp
        );
    }

    /**
     * @notice Check if a product is stored on chain
     */
    function productExistsOnChain(string memory _productId) public view returns (bool) {
        return products[_productId].exists;
    }

    /**
     * @notice Get total number of products stored
     */
    function getTotalProducts() public view returns (uint256) {
        return totalProducts;
    }

    /**
     * @notice Update trust score (owner only)
     */
    function updateTrustScore(string memory _productId, uint256 _newScore)
        public
        onlyOwner
        productExists(_productId)
    {
        require(_newScore <= 100, "Score must be 0-100");
        products[_productId].trustScore = _newScore;
        emit ProductUpdated(_productId, _newScore, block.timestamp);
    }
}