# 🪙 ERC20 Token Demo - Complete dApp

Full-featured ERC20 token demonstration with Approve, Transfer, TransferFrom, and Token Sale functionality on Hardhat local network with React frontend.

[![Hardhat](https://img.shields.io/badge/Hardhat-2.19.0-yellow)](https://hardhat.org/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB)](https://reactjs.org/)
[![ethers.js](https://img.shields.io/badge/ethers.js-5.7.2-purple)](https://docs.ethers.org/v5/)

---

## 🎯 FEATURES

### ✨ Smart Contracts
- **MyToken (ERC20)** - Standard ERC20 with approve/transferFrom mechanics
- **TokenSale** - Buy tokens with ETH at fixed price (0.001 ETH/MTK)

### 🌐 Web Interface
| Feature | Description |
|---------|-------------|
| **Transfer** | Send tokens directly to another address |
| **Approve** | Allow another address to spend your tokens |
| **TransferFrom** | Transfer tokens on behalf of approved address |
| **Check** | View balance and allowance |
| **History** | See all Transfer and Approval events |
| **Buy Token** | Purchase MTK tokens with ETH |

### 🤖 Auto Features
- ✅ **Auto-detect Chain ID** - Warns if wrong network
- ✅ **Auto-switch Network** - One-click switch to Chain ID 6666
- ✅ **Auto-deploy** - Automated setup script
- ✅ **Real-time Updates** - Balance and allowance tracking

---

## 🚀 QUICK START

### Option 1: Automated (Recommended)
```bash
./auto-start.sh
```

### Option 2: Step by Step

**Terminal 1 - Hardhat Node:**
```bash
npx hardhat node
```

**Terminal 2 - Deploy:**
```bash
npx hardhat run scripts/deploy.js --network localhost
npx hardhat run scripts/deploy-tokensale.js --network localhost  
npx hardhat run scripts/distribute-tokens.js --network localhost
```

**Terminal 3 - Frontend:**
```bash
cd frontend && npm start
```

---

## 🦊 METAMASK SETUP

### 1. Disable Security Alerts (LOCALHOST ONLY!)

⚠️ **IMPORTANT:** Only disable for localhost development

```
MetaMask → Settings → Security & Privacy:
☐ Use Phishing Detection        → OFF
☐ Blockaid Security Alerts       → OFF
```

**📖 Read:** `FIX_METAMASK_WARNING.md` for details

### 2. Add Network (Auto)

1. Open http://localhost:3000
2. See Chain ID warning popup
3. Click **"🔄 Auto switch to Chain ID 6666"**
4. Approve in MetaMask
5. Done! ✅

### 3. Add Network (Manual)

```
Network Name:     Hardhat Local (6666)
RPC URL:          http://127.0.0.1:8545
Chain ID:         6666
Currency Symbol:  ETH
```

### 4. Import Account

```
Owner (969,900 MTK):
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

---

## 📊 DEPLOYED CONTRACTS

| Contract | Address | Details |
|----------|---------|---------|
| **MyToken** | `0x5FbDB...0aa3` | 1M MTK total supply |
| **TokenSale** | `0xa513E...C853` | 100K MTK available, 0.001 ETH/MTK |

### Token Distribution
- Owner: 969,900 MTK
- Alice: 10,000 MTK
- Bob: 10,000 MTK
- Charlie: 10,000 MTK
- TokenSale: 100,000 MTK

---

## 🎮 USAGE EXAMPLES

### Transfer
```
Owner → Alice: 100 MTK
✅ Direct transfer between addresses
```

### Approve & TransferFrom
```
1. Alice approves Bob: 500 MTK
   → Bob can now spend up to 500 MTK from Alice

2. Bob transferFrom Alice → Charlie: 200 MTK
   → Alice: -200 MTK
   → Charlie: +200 MTK
   → Bob allowance: 300 MTK remaining
```

### Buy Tokens
```
Alice buys 1,000 MTK:
→ Sends 1.0 ETH to TokenSale
→ Receives 1,000 MTK
→ TokenSale available: 99,000 MTK
```

---

## 🧪 TESTING

### Test All Functions
```bash
npx hardhat run scripts/test-all-functions.js --network localhost
```

### Demo CLI (6 Scenarios)
```bash
npx hardhat run scripts/demo-transferfrom-cli.js --network localhost
```

Scenarios:
1. Basic approve & transfer
2. Multiple transfers
3. Insufficient allowance (reverted)
4. Approve additional amount
5. Revoke allowance
6. Unlimited allowance (MAX_UINT256)

### Web Functions Simulation
```bash
npx hardhat run scripts/test-web-functions.js --network localhost
```

---

## 📁 PROJECT STRUCTURE

```
├── contracts/
│   ├── MyToken.sol              # ERC20 token
│   └── TokenSale.sol            # Token sale contract
├── scripts/
│   ├── deploy.js                # Deploy MyToken
│   ├── deploy-tokensale.js      # Deploy TokenSale
│   ├── distribute-tokens.js     # Distribute to test accounts
│   ├── demo-transferfrom-cli.js # CLI demo
│   └── test-*.js                # Various test scripts
├── frontend/
│   ├── src/
│   │   ├── App.js               # React app
│   │   ├── App.css              # Styles
│   │   └── *.json               # Contract artifacts (auto-copied)
│   └── package.json
├── auto-start.sh                # Automated setup
├── check-metamask-settings.sh   # MetaMask warning reminder
└── Documentation/
    ├── QUICK_SETUP.md
    ├── FIX_METAMASK_WARNING.md  # Fix "malicious" warning
    ├── CHECK_METAMASK.md
    └── BUY_TOKEN_COMPLETE.md
```

---

## ❓ TROUBLESHOOTING

### "call revert exception"
**Problem:** Wrong Chain ID in MetaMask

**Solution:**
```bash
# Check current setup
npx hardhat run scripts/check-metamask.js --network localhost

# In MetaMask: Switch to Chain ID 6666
```

### "Malicious activity detected"
**Problem:** MetaMask security alerts enabled

**Solution:** See `FIX_METAMASK_WARNING.md`
```
MetaMask → Settings → Security & Privacy
→ Disable "Phishing Detection" and "Blockaid Alerts"
```

### Contract not found
```bash
# Redeploy everything
npx hardhat run scripts/deploy.js --network localhost
npx hardhat run scripts/deploy-tokensale.js --network localhost
```

---

## 🛠️ TECH STACK

- **Blockchain:** Hardhat 2.19.0
- **Smart Contracts:** Solidity 0.8.20, OpenZeppelin 5.0.0
- **Frontend:** React 18, ethers.js 5.7.2
- **Network:** Local (Chain ID 6666)
- **Wallet:** MetaMask

---

## 📚 DOCUMENTATION

| File | Description |
|------|-------------|
| `QUICK_SETUP.md` | 2-minute setup guide |
| `FIX_METAMASK_WARNING.md` | Fix malicious/unknown warnings |
| `CHECK_METAMASK.md` | Setup checklist |
| `BUY_TOKEN_COMPLETE.md` | Buy token documentation |
| `CLI_DEMO_README.md` | CLI demo guide |
| `AUTO_METAMASK.md` | Auto-switch network docs |

---

## 🎯 TESTING CHECKLIST

- [ ] Hardhat node running (port 8545)
- [ ] Chain ID = 6666
- [ ] Contracts deployed
- [ ] Frontend running (port 3000)
- [ ] MetaMask security alerts OFF
- [ ] Connected to Chain ID 6666
- [ ] Account imported
- [ ] All functions working

---

## 📝 QUICK REFERENCE

### Addresses
```bash
Owner:   0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Alice:   0x70997970C51812dc3A010C7d01b50e0d17dc79C8
Bob:     0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
Charlie: 0x90F79bf6EB2c4f870365E785982E1f101E93b906
```

### Network
```bash
RPC:      http://127.0.0.1:8545
Chain ID: 6666
Frontend: http://localhost:3000
```

---

## 📄 LICENSE

MIT

---

**Built with ❤️ using Hardhat, React, and ethers.js**

For detailed setup and troubleshooting, check the documentation files! 🚀
# blockchain-2025
