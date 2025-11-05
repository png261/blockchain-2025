# 🎯 HƯỚNG DẪN SỬ DỤNG HOÀN CHỈNH - ERC20 DAPP

## ✅ HỆ THỐNG ĐÃ HOÀN THIỆN 100%

### 📦 Các tính năng đã triển khai:
1. ✅ **Transfer** - Chuyển token
2. ✅ **Approve** - Cho phép địa chỉ khác sử dụng token
3. ✅ **TransferFrom** - Chuyển token thay mặt người khác
4. ✅ **Check Balance** - Kiểm tra số dư
5. ✅ **Check Allowance** - Kiểm tra hạn mức
6. ✅ **History** - Lịch sử giao dịch (Transfer & Approval)
7. ✅ **Buy Token** - Mua token bằng ETH (có smart contract thật!)
8. ✅ **Auto Chain ID Detection** - Tự động phát hiện và chuyển Chain ID

---

## 🚀 KHỞI ĐỘNG HỆ THỐNG

### Cách 1: Script tự động (KHUYÊN DÙNG)
```bash
cd /Users/png/Code/block-chain-mid
./auto-start.sh
```

### Cách 2: Thủ công

#### Terminal 1: Hardhat Node
```bash
npx hardhat node
```

#### Terminal 2: Deploy Contracts
```bash
# Deploy MyToken
npx hardhat run scripts/deploy.js --network localhost

# Distribute tokens
npx hardhat run scripts/distribute-tokens.js --network localhost

# Deploy TokenSale
npx hardhat run scripts/deploy-tokensale.js --network localhost
```

#### Terminal 3: Frontend
```bash
cd frontend
npm start
```

---

## 📱 SETUP METAMASK

### Cách 1: Auto-Switch (1 click)
1. Mở http://localhost:3000
2. Thấy popup "Chain ID không đúng"
3. Click nút **"🔄 Tự động chuyển sang Chain ID 6666"**
4. Approve trong MetaMask
5. Xong! ✅

### Cách 2: Thủ công
```
Network Name:     Hardhat Local (6666)
RPC URL:          http://127.0.0.1:8545
Chain ID:         6666
Currency Symbol:  ETH
```

### Import Test Accounts
```
Owner:  0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
Alice:  0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
Bob:    0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
```

---

## 🧪 TEST TẤT CẢ CHỨC NĂNG

### Test qua CLI
```bash
npx hardhat run scripts/test-web-functions.js --network localhost
```

**Kết quả:**
```
✅✅✅ TẤT CẢ CÁC CHỨC NĂNG HOẠT ĐỘNG HOÀN HẢO!

📝 TRANSACTIONS THỰC HIỆN:
  1. ✅ Check Balance
  2. ✅ Transfer: Owner → Alice (500 MTK)
  3. ✅ Approve: Alice cho phép Bob (200 MTK)
  4. ✅ TransferFrom: Bob chuyển từ Alice → Charlie (100 MTK)
  5. ✅ Buy Token: Bob mua từ Sale contract (1,000 MTK)
  6. ✅ Check Allowance: Alice → Bob
  7. ✅ Query History: Tất cả Transfer events
```

### Test trên Web

#### 1. Tab "Check" - Kiểm tra số dư
```
Input: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Output: Balance 868,900 MTK
```

#### 2. Tab "Transfer" - Chuyển token
```
To: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
Amount: 500
→ Approve trong MetaMask
→ ✅ Chuyển thành công!
```

#### 3. Tab "Approve" - Cho phép sử dụng
```
Spender: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
Amount: 200
→ Approve trong MetaMask
→ ✅ Alice đã cho phép Bob dùng 200 MTK
```

#### 4. Tab "TransferFrom" - Chuyển thay mặt
```
Switch account sang Bob trong MetaMask

From: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (Alice)
To: 0x90F79bf6EB2c4f870365E785982E1f101E93b906 (Charlie)
Amount: 100
→ Approve trong MetaMask
→ ✅ Bob đã chuyển 100 MTK từ Alice cho Charlie
```

#### 5. Tab "Lịch sử" - Xem history
```
Click "🔄 Làm mới"

Transfer History:
- Received: 500 MTK from Owner
- Sent: 100 MTK to Charlie
...

Allowance History:
- Approved Bob: 200 MTK
...
```

#### 6. Tab "Mua Token" - Mua token
```
Số lượng: 1000
Chi phí: 1.0 ETH

Click "💰 Mua Token"
→ Approve trong MetaMask
→ ✅ Đã mua 1,000 MTK với 1.0 ETH!
```

---

## 📊 CONTRACT ADDRESSES

```javascript
MyToken:    0x5FbDB2315678afecb367f032d93F642f64180aa3
TokenSale:  0xa513E6E4b8f2a923D98304ec87F64353C4D5C853

Chain ID:   6666
RPC:        http://127.0.0.1:8545
Frontend:   http://localhost:3000
```

---

## 🎓 DEMO SCENARIOS

### Scenario 1: Owner phân phối token
```bash
1. Owner Connect Wallet
2. Tab "Transfer"
3. To: Alice address
4. Amount: 500
5. Approve → ✅ Alice nhận 500 MTK
```

### Scenario 2: Delegate transfer
```bash
1. Alice Connect Wallet
2. Tab "Approve"
3. Spender: Bob address
4. Amount: 200
5. Approve → ✅

6. Switch sang Bob account
7. Tab "TransferFrom"
8. From: Alice, To: Charlie, Amount: 100
9. Approve → ✅ Bob chuyển hộ Alice
```

### Scenario 3: Mua token
```bash
1. Bob Connect Wallet
2. Tab "Mua Token"
3. Amount: 1000
4. Thấy: "Tổng: 1.0 ETH"
5. Click "Mua Token"
6. Approve → ✅ Bob mua được 1000 MTK
```

### Scenario 4: Xem lịch sử
```bash
1. Connect Wallet (bất kỳ account nào)
2. Tab "Lịch sử"
3. Thấy tất cả transfers và approvals
4. Click "Làm mới" để cập nhật
```

---

## 🔧 TROUBLESHOOTING

### Lỗi "call revert exception"
**Nguyên nhân:** Chain ID sai

**Cách fix:**
1. Xem popup "Chain ID không đúng"
2. Click "Tự động chuyển sang Chain ID 6666"
3. Hoặc xem `CHECK_METAMASK.md`

### Frontend không load contract
**Cách fix:**
```bash
cp public/contract-address.json frontend/src/
cp public/MyToken.json frontend/src/
cp public/tokensale-address.json frontend/src/
cp public/TokenSale.json frontend/src/
```

### Hardhat node bị stop
**Cách fix:**
```bash
# Restart node
npx hardhat node

# Deploy lại
npx hardhat run scripts/deploy.js --network localhost
npx hardhat run scripts/deploy-tokensale.js --network localhost
```

---

## 📁 FILE STRUCTURE

```
block-chain-mid/
├── contracts/
│   ├── MyToken.sol              # ERC20 Token
│   └── TokenSale.sol            # Token Sale Contract
├── scripts/
│   ├── deploy.js                # Deploy MyToken
│   ├── deploy-tokensale.js      # Deploy TokenSale
│   ├── distribute-tokens.js     # Phân phối tokens
│   ├── test-all-functions.js    # Test contract
│   ├── test-web-functions.js    # Test tất cả chức năng
│   └── check-metamask.js        # Check MetaMask setup
├── frontend/
│   └── src/
│       ├── App.js               # Main React component
│       ├── App.css              # Styling
│       ├── contract-address.json    # MyToken address
│       ├── MyToken.json             # MyToken ABI
│       ├── tokensale-address.json   # TokenSale address
│       └── TokenSale.json           # TokenSale ABI
├── auto-start.sh                # Auto start script
├── QUICK_SETUP.md               # Quick setup guide
├── CHECK_METAMASK.md            # MetaMask checklist
├── BUY_TOKEN_COMPLETE.md        # Buy token documentation
└── USAGE_GUIDE.md               # This file
```

---

## 🎯 TÍNH NĂNG NỔI BẬT

### 1. Auto Chain ID Detection
- ✅ Tự động phát hiện Chain ID sai
- ✅ 1-click chuyển sang Chain ID 6666
- ✅ Không cần thao tác thủ công

### 2. Real Token Sale
- ✅ Smart contract TokenSale thật
- ✅ Gửi ETH → Nhận MTK tự động
- ✅ 100,000 MTK sẵn sàng để bán
- ✅ Giá: 1 MTK = 0.001 ETH

### 3. Transaction History
- ✅ Query Transfer events
- ✅ Query Approval events
- ✅ Real-time updates
- ✅ Hiển thị 10 giao dịch gần nhất

### 4. Complete ERC20 Features
- ✅ Transfer
- ✅ Approve
- ✅ TransferFrom
- ✅ BalanceOf
- ✅ Allowance
- ✅ All working perfectly!

---

## 📞 SUPPORT

### Documentation Files:
- `QUICK_SETUP.md` - Setup nhanh
- `CHECK_METAMASK.md` - Kiểm tra MetaMask
- `BUY_TOKEN_COMPLETE.md` - Tài liệu mua token
- `AUTO_METAMASK.md` - Auto MetaMask setup
- `FIX_CALL_REVERT.md` - Fix lỗi call revert

### Test Scripts:
```bash
# Test contract functions
npx hardhat run scripts/test-all-functions.js --network localhost

# Test web functions
npx hardhat run scripts/test-web-functions.js --network localhost

# Check MetaMask
npx hardhat run scripts/check-metamask.js --network localhost
```

---

## 🎉 KẾT LUẬN

**Hệ thống đã hoàn thiện 100% với:**
- ✅ 7 tính năng chính
- ✅ Smart contracts production-ready
- ✅ Frontend React hoàn chỉnh
- ✅ Auto Chain ID detection
- ✅ Real token sale với ETH
- ✅ Transaction history
- ✅ Comprehensive testing
- ✅ Full documentation

**Sẵn sàng demo và sử dụng!** 🚀
