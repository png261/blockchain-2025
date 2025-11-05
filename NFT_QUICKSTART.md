# 🚀 NFT Quick Start Guide

## ⚡ 3-Minute Setup

### Step 1: Start Hardhat Node
```bash
npx hardhat node
```

### Step 2: Deploy Contracts (New Terminal)
```bash
# Deploy NFT contract
npx hardhat run scripts/deploy-nft.js --network localhost

# Mint sample NFTs
npx hardhat run scripts/mint-nft.js --network localhost
```

### Step 3: Start Frontend (New Terminal)
```bash
cd frontend
npm start
```

### Step 4: Use the App
1. Open http://localhost:3000
2. Click **"🖼️ NFT"** button (top-right corner)
3. Click **"🔗 Connect Wallet"**
4. Explore your NFTs!

---

## 🎯 What You Get

After running the scripts above, you'll have:

- ✅ **5 NFTs minted**
  - Owner: 2 NFTs (Token #1, #2)
  - Alice: 1 NFT (Token #3)
  - Bob: 1 NFT (Token #4)
  - Charlie: 1 NFT (Token #5)

- ✅ **Sample IPFS metadata**
  - CryptoPunk style
  - Bored Ape style
  - Cool Cat style
  - Doodle style
  - Azuki style

---

## 🦊 MetaMask Setup

### Import Test Accounts

Use these private keys in MetaMask:

```
Owner (2 NFTs):
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Alice (1 NFT):
0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d

Bob (1 NFT):
0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a

Charlie (1 NFT):
0xdbda1821b80551c9d65939329250298aa3472ba22feea921c0cf5d620ea67b97
```

### View NFTs in MetaMask

1. Switch to the account that owns NFTs
2. Go to "NFTs" tab in MetaMask
3. Click "Import NFT"
4. Enter:
   - **Address:** (from `public/mynft-address.json`)
   - **Token ID:** 1, 2, 3, 4, or 5
5. Click "Import"

---

## 📱 Using the Web Interface

### 👁️ View My NFTs
- See all your NFTs
- View IPFS metadata URIs
- Click to view on IPFS gateway

### 🎨 Mint New NFT
```
Mint To Address: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
IPFS URI: ipfs://QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o
```
Click "Mint NFT" and approve in MetaMask

### 🔄 Transfer NFT
```
Token ID: 1
To Address: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
```
Click "Transfer NFT" and approve in MetaMask

### 🔍 Query NFT Info
```
Token ID: 1
```
Click "Query" to see owner, minter, and metadata

---

## 🎨 Create Your Own NFT

### 1. Create Metadata JSON

Create a file `metadata.json`:
```json
{
  "name": "My Awesome NFT #1",
  "description": "This is my first custom NFT!",
  "image": "ipfs://QmXxx.../image.png",
  "attributes": [
    {
      "trait_type": "Background",
      "value": "Blue"
    },
    {
      "trait_type": "Rarity",
      "value": "Legendary"
    }
  ]
}
```

### 2. Upload to IPFS

**Option A - Pinata (Recommended):**
1. Sign up at https://pinata.cloud (free)
2. Upload `metadata.json`
3. Copy the CID (e.g., `QmXxx...`)

**Option B - NFT.Storage:**
1. Sign up at https://nft.storage (free)
2. Upload your file
3. Copy the IPFS URI

### 3. Mint Your NFT

In the web interface:
1. Go to "Mint NFT" tab
2. Enter your address
3. Enter IPFS URI: `ipfs://YOUR_CID`
4. Click "Mint NFT"
5. Approve in MetaMask
6. Done!

---

## 🧪 Test Scenarios

### Scenario 1: Transfer NFT to Friend

```bash
# 1. Check your NFTs
# Go to "My NFTs" tab, note your token ID

# 2. Transfer
# Go to "Transfer" tab
# Enter token ID and friend's address
# Approve in MetaMask
```

### Scenario 2: Approve Someone to Transfer Your NFT

```javascript
// In Hardhat console:
const nft = await ethers.getContractAt("MyNFT", "CONTRACT_ADDRESS");
const [owner, alice, bob] = await ethers.getSigners();

// Owner approves Bob to transfer Token #1
await nft.connect(owner).approve(bob.address, 1);

// Bob can now transfer Token #1 from Owner to Alice
await nft.connect(bob).transferNFT(owner.address, alice.address, 1);
```

### Scenario 3: Batch Mint Multiple NFTs

Run the script:
```bash
npx hardhat run scripts/mint-nft.js --network localhost
```

Or use Hardhat console:
```javascript
const uris = [
  "ipfs://QmXxx1...",
  "ipfs://QmXxx2...",
  "ipfs://QmXxx3..."
];

await nft.batchMintNFT(recipient, uris);
```

---

## 📊 Contract Info

After deployment, check these files:

**Contract Address:**
```bash
cat public/mynft-address.json
```

**Minted NFTs:**
```bash
cat public/minted-nfts.json
```

**Transfer History:**
```bash
cat public/nft-transfer-history.json
```

---

## 🔗 Useful IPFS Gateways

View your NFT metadata:

- https://ipfs.io/ipfs/YOUR_CID
- https://gateway.pinata.cloud/ipfs/YOUR_CID
- https://cloudflare-ipfs.com/ipfs/YOUR_CID
- https://YOUR_CID.ipfs.dweb.link

---

## 🐛 Troubleshooting

### "NFT contract not deployed"
```bash
npx hardhat run scripts/deploy-nft.js --network localhost
```

### "Token does not exist"
```bash
npx hardhat run scripts/mint-nft.js --network localhost
```

### Can't see NFTs in frontend
```bash
# Copy contract files
cp public/mynft-address.json frontend/src/
cp public/MyNFT.json frontend/src/

# Restart frontend
cd frontend
npm start
```

### Wrong Chain ID
Click the "Switch to Chain ID 6666" button in the app, or:

```
MetaMask → Networks → Add Network
Network Name: Hardhat Local (6666)
RPC URL: http://127.0.0.1:8545
Chain ID: 6666
Currency: ETH
```

---

## 📚 More Information

For detailed documentation, see:
- **NFT_GUIDE.md** - Complete NFT implementation guide
- **README.md** - Project overview
- **USAGE_GUIDE.md** - Full usage documentation

---

## 🎉 You're Ready!

You now have a fully functional NFT system with:
- ✅ ERC721 smart contract
- ✅ IPFS metadata integration
- ✅ Mint, transfer, and query functions
- ✅ Beautiful web interface
- ✅ MetaMask integration

**Start creating and trading your NFTs!** 🖼️🚀
