# 🖼️ NFT (ERC721) Implementation Guide

## 📋 Overview

This guide explains how to use the ERC721 NFT functionality added to the project. The implementation includes:

- ✅ **ERC721 Smart Contract** with IPFS metadata support
- ✅ **Mint NFTs** with custom IPFS URIs
- ✅ **Transfer NFTs** between accounts
- ✅ **View NFT** ownership and metadata
- ✅ **Web Interface** for all NFT operations

---

## 🚀 Quick Start

### 1. Deploy NFT Contract

```bash
# Make sure Hardhat node is running
npx hardhat node

# In another terminal, deploy the NFT contract
npx hardhat run scripts/deploy-nft.js --network localhost
```

**Expected Output:**
```
🚀 Deploying MyNFT contract...
📍 Deploying with account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266

✅ MyNFT deployed to: 0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
📝 Contract Info:
   Name: MyNFT
   Symbol: MNFT
   Total Minted: 0
```

### 2. Mint NFTs with IPFS Metadata

```bash
npx hardhat run scripts/mint-nft.js --network localhost
```

This will mint 5 sample NFTs distributed across test accounts (Owner, Alice, Bob, Charlie).

### 3. Transfer NFTs Between Accounts

```bash
npx hardhat run scripts/transfer-nft.js --network localhost
```

This demonstrates transferring NFTs and using the approve/transferFrom pattern.

### 4. Start Frontend

```bash
cd frontend
npm start
```

Open http://localhost:3000 and click the **"🖼️ NFT"** button in the top-right corner.

---

## 📝 Smart Contract Features

### Contract: MyNFT.sol

```solidity
contract MyNFT is ERC721, ERC721URIStorage, Ownable
```

#### Key Functions:

| Function | Description |
|----------|-------------|
| `mintNFT(address to, string ipfsURI)` | Mint a new NFT with IPFS metadata |
| `batchMintNFT(address to, string[] ipfsURIs)` | Mint multiple NFTs at once |
| `transferNFT(address from, address to, uint256 tokenId)` | Transfer an NFT |
| `tokensOfOwner(address owner)` | Get all token IDs owned by an address |
| `getNFTInfo(uint256 tokenId)` | Get NFT owner, minter, and metadata URI |
| `balanceOf(address owner)` | Get number of NFTs owned |
| `ownerOf(uint256 tokenId)` | Get owner of a specific NFT |
| `approve(address to, uint256 tokenId)` | Approve someone to transfer your NFT |
| `getApproved(uint256 tokenId)` | Check who is approved for an NFT |

---

## 🎨 Working with IPFS Metadata

### Metadata Format

NFT metadata should be stored as JSON on IPFS:

```json
{
  "name": "Cool NFT #1",
  "description": "This is an awesome NFT",
  "image": "ipfs://QmXxx.../image.png",
  "attributes": [
    {
      "trait_type": "Color",
      "value": "Blue"
    },
    {
      "trait_type": "Rarity",
      "value": "Rare"
    }
  ]
}
```

### How to Upload to IPFS

#### Option 1: Use Pinata (Recommended)

1. Sign up at https://pinata.cloud (free tier available)
2. Upload your metadata JSON file
3. Get the CID (e.g., `QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o`)
4. Use URI format: `ipfs://YOUR_CID`

#### Option 2: Use NFT.Storage

1. Sign up at https://nft.storage (free)
2. Upload your metadata
3. Get the IPFS URI

#### Option 3: Use IPFS Desktop

1. Install IPFS Desktop from https://docs.ipfs.tech/install/
2. Add your file
3. Get the CID

### Sample IPFS URIs (For Testing)

The scripts include these sample URIs:

```javascript
ipfs://QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o  // CryptoPunk style
ipfs://QmZU8bKEG8fhcQwKoLHfjtJoKBzvUT5LFR3f8dEz86WdVe  // Bored Ape style
ipfs://QmPbxeGcXhYQQNgsC6a36dDyYUcHgMLnGKnF8pVFmGsvqi  // Cool Cat style
```

---

## 💻 Using the Web Interface

### Connect Wallet

1. Open http://localhost:3000
2. Click **"🖼️ NFT"** button (top-right)
3. Click **"🔗 Connect Wallet"**
4. Approve in MetaMask

### View Your NFTs

**Tab: 👁️ My NFTs**

- See all NFTs you own
- View token IDs and IPFS URIs
- Click "View on IPFS" to see metadata

### Mint New NFT

**Tab: 🎨 Mint NFT**

1. Enter recipient address (or your own address)
2. Enter IPFS URI (e.g., `ipfs://QmXxx...`)
3. Click **"🎨 Mint NFT"**
4. Approve in MetaMask

Example:
```
Mint To: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
IPFS URI: ipfs://QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o
```

### Transfer NFT

**Tab: 🔄 Transfer**

1. Enter token ID you want to transfer
2. Enter recipient address
3. Click **"🔄 Transfer NFT"**
4. Approve in MetaMask

Example:
```
Token ID: 1
To Address: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
```

### Query NFT Information

**Tab: 🔍 Query**

1. Enter any token ID
2. Click **"🔍 Query"**
3. See owner, minter, and metadata URI

---

## 🧪 Testing Scenarios

### Scenario 1: Mint Your First NFT

```bash
# Deploy contract
npx hardhat run scripts/deploy-nft.js --network localhost

# Open frontend and connect wallet
# Go to "Mint NFT" tab
# Mint to your address with sample IPFS URI
```

### Scenario 2: Transfer NFT to Friend

```bash
# Mint an NFT first
npx hardhat run scripts/mint-nft.js --network localhost

# In frontend:
# 1. Go to "My NFTs" - note your token ID
# 2. Go to "Transfer" tab
# 3. Enter token ID and friend's address
# 4. Approve transaction
```

### Scenario 3: Approve & Transfer From

```javascript
// Alice approves Bob to transfer her NFT
await nft.connect(alice).approve(bob.address, tokenId);

// Bob transfers from Alice to Charlie
await nft.connect(bob).transferNFT(
  alice.address,   // from
  charlie.address, // to
  tokenId
);
```

### Scenario 4: Batch Mint

```javascript
const ipfsURIs = [
  "ipfs://QmXxx1...",
  "ipfs://QmXxx2...",
  "ipfs://QmXxx3..."
];

await nft.batchMintNFT(recipient, ipfsURIs);
```

---

## 📊 Contract Addresses

After deployment, addresses are saved to:

```
public/mynft-address.json
frontend/src/mynft-address.json
```

Example:
```json
{
  "address": "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
  "deployer": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
  "chainId": "6666"
}
```

---

## 🦊 MetaMask Integration

### Import NFT Contract

1. Open MetaMask
2. Go to "NFTs" tab
3. Click "Import NFT"
4. Enter contract address: (from mynft-address.json)
5. Enter your token ID
6. Click "Add"

### View NFT in MetaMask

MetaMask will display:
- NFT name and symbol (MyNFT - MNFT)
- Token ID
- Metadata from IPFS (if available)

---

## 🔧 Troubleshooting

### Error: "NFT contract not deployed"

**Solution:**
```bash
npx hardhat run scripts/deploy-nft.js --network localhost
```

### Error: "Token does not exist"

**Cause:** Token ID hasn't been minted yet

**Solution:**
```bash
npx hardhat run scripts/mint-nft.js --network localhost
```

### IPFS Gateway Issues

If IPFS links don't load, try alternative gateways:

- https://ipfs.io/ipfs/QmXxx...
- https://gateway.pinata.cloud/ipfs/QmXxx...
- https://cloudflare-ipfs.com/ipfs/QmXxx...

### Contract Not Found in Frontend

**Solution:**
```bash
# Copy contract files to frontend
cp public/mynft-address.json frontend/src/
cp public/MyNFT.json frontend/src/

# Restart frontend
cd frontend
npm start
```

---

## 📁 File Structure

```
contracts/
├── MyNFT.sol                    # ERC721 NFT contract

scripts/
├── deploy-nft.js                # Deploy NFT contract
├── mint-nft.js                  # Mint NFTs with IPFS metadata
└── transfer-nft.js              # Transfer NFTs between accounts

frontend/src/
├── NFTApp.js                    # NFT frontend component
├── NFTApp.css                   # NFT styling
├── mynft-address.json           # Contract address (auto-generated)
└── MyNFT.json                   # Contract ABI (auto-generated)

public/
├── mynft-address.json           # Contract address
├── MyNFT.json                   # Contract ABI
├── minted-nfts.json             # Minted NFT records
└── nft-transfer-history.json    # Transfer history
```

---

## 🎯 Key Differences: ERC20 vs ERC721

| Feature | ERC20 (Fungible) | ERC721 (Non-Fungible) |
|---------|------------------|----------------------|
| **Type** | Fungible tokens | Unique tokens (NFTs) |
| **Interchangeable** | Yes (1 MTK = 1 MTK) | No (each NFT is unique) |
| **Amount** | Decimal amounts | Whole tokens only |
| **Metadata** | None | IPFS URI per token |
| **Use Case** | Currency, rewards | Art, collectibles, tickets |
| **Transfer** | `transfer(to, amount)` | `transferFrom(from, to, tokenId)` |
| **Balance** | `balanceOf()` returns amount | `balanceOf()` returns count |

---

## 🔗 Useful Commands

```bash
# Deploy
npx hardhat run scripts/deploy-nft.js --network localhost

# Mint NFTs
npx hardhat run scripts/mint-nft.js --network localhost

# Transfer NFTs
npx hardhat run scripts/transfer-nft.js --network localhost

# Compile contracts
npx hardhat compile

# Clean and recompile
npx hardhat clean && npx hardhat compile

# Check contract size
npx hardhat size-contracts
```

---

## 📚 Additional Resources

### IPFS
- Official docs: https://docs.ipfs.tech/
- Pinata: https://pinata.cloud
- NFT.Storage: https://nft.storage

### ERC721 Standard
- EIP-721: https://eips.ethereum.org/EIPS/eip-721
- OpenZeppelin: https://docs.openzeppelin.com/contracts/erc721

### NFT Metadata
- OpenSea standard: https://docs.opensea.io/docs/metadata-standards
- NFT metadata guide: https://nftschool.dev/reference/metadata-schemas/

---

## 🎉 Summary

You now have a complete NFT system with:

- ✅ ERC721 smart contract
- ✅ IPFS metadata integration
- ✅ Mint, transfer, and query functions
- ✅ Web interface with MetaMask
- ✅ Complete documentation

**Next Steps:**
1. Create your own NFT metadata
2. Upload to IPFS
3. Mint your custom NFTs
4. Share with others!

---

**Happy NFT minting! 🎨🖼️**
