# 🔒 FIX METAMASK "MALICIOUS" & "UNKNOWN USER" WARNING

## ❓ VẤN ĐỀ:

Khi thực hiện giao dịch trên localhost, MetaMask hiển thị:
- ⚠️ **"Unknown user"** hoặc **"Unknown contract"**
- ⚠️ **"This is a deceptive request"** / **"Malicious activity detected"**
- ⚠️ Cảnh báo màu đỏ/cam
- ⚠️ Yêu cầu xác nhận nhiều lần

**NGUYÊN NHÂN:**
```
┌─────────────────────────────────────────────────────────┐
│ MetaMask Security System:                               │
├─────────────────────────────────────────────────────────┤
│ ✓ Phishing Detection                                    │
│ ✓ Blockaid Security Alerts                              │
│ ✓ Contract Verification Check                           │
│ ✓ Domain Reputation Check                               │
└─────────────────────────────────────────────────────────┘

Localhost (127.0.0.1:3000):
├─ ❌ Không có SSL certificate
├─ ❌ Không có domain reputation
├─ ❌ Contract chưa verify
└─ ❌ Không có thông tin về contract creator

→ MetaMask nghi ngờ đây là trang lừa đảo!
```

---

## ✅ GIẢI PHÁP (3 PHƯƠNG ÁN):

### 🔸 PHƯƠNG ÁN 1: TẮT SECURITY ALERTS (NHANH NHẤT)

**Chỉ áp dụng cho LOCALHOST khi development!**

#### Bước 1: Tắt Phishing Detection
1. Mở MetaMask
2. Click Settings (⚙️) → **Security & Privacy**
3. Tìm **"Use Phishing Detection"**
4. **TẮT** (toggle off)

#### Bước 2: Tắt Blockaid Alerts
1. Vẫn trong Security & Privacy
2. Tìm **"Blockaid Security Alerts"** (hoặc "Security Alerts")
3. **TẮT** (toggle off)

#### Bước 3: Tắt Transaction Insights
1. Settings → **Experimental**
2. Tìm **"Enable Transaction Insights"**
3. **TẮT** (nếu có)

**Kết quả:**
```
✅ Không còn cảnh báo "malicious"
✅ Không còn "unknown user"
✅ Giao dịch approve nhanh hơn
```

⚠️ **QUAN TRỌNG:**
```
PHẢI BẬT LẠI khi làm việc với:
- Mainnet
- Testnet public (Sepolia, Goerli, etc.)
- Bất kỳ network nào không phải localhost

Để bật lại:
Settings → Security & Privacy → BẬT tất cả options
```

---

### 🔸 PHƯƠNG ÁN 2: WHITELIST LOCALHOST (AN TOÀN HƠN)

#### Trong MetaMask:
1. Settings → **Advanced**
2. Tìm **"Manage site connections"** hoặc **"Connected sites"**
3. Thêm `http://localhost:3000` vào whitelist
4. Cấp quyền "trusted"

#### Hoặc trong Browser:
1. Mở Developer Console (F12)
2. Application → Storage → Clear site data
3. Reload trang
4. Reconnect wallet
5. Chọn "Always trust this site"

---

### 🔸 PHƯƠNG ÁN 3: CẢI THIỆN CONTRACT (DÀI HẠN)

Thêm metadata để MetaMask nhận diện:

#### File: contracts/MyToken.sol
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MyToken
 * @author Your Name / Team
 * @notice Demo ERC20 Token for Hardhat Local Development
 * @dev Includes mint function for owner
 */
contract MyToken is ERC20, Ownable {
    /// @notice Contract version for tracking
    string public constant VERSION = "1.0.0";
    
    /// @notice Website/documentation URL
    string public constant WEBSITE = "http://localhost:3000";
    
    constructor() ERC20("MyToken", "MTK") Ownable(msg.sender) {
        _mint(msg.sender, 1_000_000 * 10**decimals());
    }

    /**
     * @notice Mint new tokens (owner only)
     * @param to Recipient address
     * @param amount Amount to mint (in wei)
     */
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
```

#### Deploy lại:
```bash
npx hardhat clean
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
npx hardhat run scripts/distribute-tokens.js --network localhost
```

---

## 📋 CHECKLIST TẮT CẢNH BÁO:

```
☐ Settings → Security & Privacy
  ☐ TẮT "Use Phishing Detection"
  ☐ TẮT "Blockaid Security Alerts"
  
☐ Settings → Experimental
  ☐ TẮT "Transaction Insights" (nếu có)

☐ Clear MetaMask cache:
  ☐ Settings → Advanced → "Clear activity tab data"
  
☐ Reload browser (Ctrl+Shift+R)

☐ Reconnect wallet
```

---

## 🧪 TEST:

### Sau khi tắt alerts:

1. **Mở http://localhost:3000**
2. **Connect Wallet** → Không còn cảnh báo
3. **Tab Transfer** → Gửi 10 MTK
4. **Kiểm tra MetaMask popup:**
   ```
   ✅ Màu xanh/trắng bình thường
   ✅ Không có cảnh báo đỏ/cam
   ✅ "Transfer 10 MTK"
   ✅ Estimated gas fee
   ✅ [Confirm] button
   ```
5. **Click Confirm** → Giao dịch thành công!

---

## 🔍 SO SÁNH:

### TRƯỚC (Alerts BẬT):
```
┌─────────────────────────────────────┐
│ ⚠️ SECURITY ALERT                   │
├─────────────────────────────────────┤
│ Unknown user                        │
│ This is a deceptive request         │
│                                     │
│ Contract: 0x5Fb...0aa3              │
│ ⚠️ Malicious activity detected      │
│                                     │
│ [I understand the risk]             │
│ [Reject]              [Confirm]     │
└─────────────────────────────────────┘
```

### SAU (Alerts TẮT):
```
┌─────────────────────────────────────┐
│ TRANSFER                            │
├─────────────────────────────────────┤
│ To: 0x7099...79C8                   │
│ Amount: 10 MTK                      │
│                                     │
│ Gas fee: 0.000024 ETH               │
│                                     │
│ [Reject]              [Confirm]     │
└─────────────────────────────────────┘
```

---

## 💡 TẠI SAO CÓ CẢNH BÁO?

MetaMask bảo vệ users khỏi:
1. **Phishing sites** - Trang web giả mạo
2. **Malicious contracts** - Smart contract lừa đảo
3. **Drain attacks** - Rút hết token
4. **Fake tokens** - Token giả mạo

Localhost triggers cảnh báo vì:
- Không có HTTPS
- Không có domain verification
- Contract chưa verify (no source code)
- Địa chỉ lạ (chưa được verified)

**Đây là tính năng tốt cho mainnet, nhưng gây phiền toái khi dev!**

---

## 🎯 KHUYẾN NGHỊ:

### Khi Development (Localhost):
```bash
✅ TẮT Security Alerts
✅ Test nhanh hơn
✅ Ít popup hơn
```

### Khi Deploy Testnet/Mainnet:
```bash
⚠️ BẬT LẠI Security Alerts
⚠️ Verify contract trên Etherscan
⚠️ Add token info to MetaMask
⚠️ Use HTTPS domain
```

---

## 📝 SCRIPT TỰ ĐỘNG NHẮC NHỞ:

Tạo file `.metamask-dev-mode.md` trong project:

```markdown
# 🔒 METAMASK DEV MODE SETUP

Remember to DISABLE these settings for localhost development:

Settings → Security & Privacy:
- [ ] Use Phishing Detection: OFF
- [ ] Blockaid Security Alerts: OFF

Settings → Experimental:
- [ ] Transaction Insights: OFF

⚠️ REMEMBER TO RE-ENABLE when using mainnet!
```

---

## ✅ KẾT QUẢ MONG ĐỢI:

Sau khi tắt alerts:
```
✅ Không còn "Unknown user"
✅ Không còn "Malicious activity"  
✅ Không còn cảnh báo màu đỏ
✅ Popup approve bình thường
✅ Transaction nhanh hơn
✅ UX tốt hơn cho testing
```

---

**Tắt security alerts chỉ cho localhost development. Luôn bật lại khi làm việc với mainnet!** 🔒
