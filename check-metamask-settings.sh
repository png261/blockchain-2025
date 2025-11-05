#!/bin/bash

# Colors
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo ""
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${YELLOW}  ⚠️  METAMASK SECURITY ALERTS WARNING${NC}"
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${RED}Nếu bạn thấy cảnh báo trong MetaMask:${NC}"
echo -e "  ⚠️  \"Unknown user\""
echo -e "  ⚠️  \"Malicious activity detected\""
echo -e "  ⚠️  \"This is a deceptive request\""
echo ""
echo -e "${GREEN}CÁCH FIX (chỉ cho localhost development):${NC}"
echo ""
echo -e "${BLUE}1. Mở MetaMask${NC}"
echo -e "   → Settings (⚙️) → Security & Privacy"
echo ""
echo -e "${BLUE}2. TẮT các options sau:${NC}"
echo -e "   □ ${YELLOW}Use Phishing Detection${NC}         → TẮT"
echo -e "   □ ${YELLOW}Blockaid Security Alerts${NC}       → TẮT"
echo ""
echo -e "${BLUE}3. (Tùy chọn) Settings → Experimental${NC}"
echo -e "   □ ${YELLOW}Transaction Insights${NC}           → TẮT"
echo ""
echo -e "${RED}⚠️  QUAN TRỌNG:${NC}"
echo -e "   ${RED}BẬT LẠI${NC} các settings này khi làm việc với mainnet/testnet!"
echo ""
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${GREEN}Xem hướng dẫn chi tiết:${NC}"
echo -e "  cat FIX_METAMASK_WARNING.md"
echo ""
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Ask user if they want to continue
read -p "Đã tắt security alerts trong MetaMask? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]
then
    echo ""
    echo -e "${YELLOW}Hãy tắt security alerts trước khi tiếp tục để tránh cảnh báo.${NC}"
    echo ""
    exit 1
fi

echo ""
echo -e "${GREEN}✅ Tiếp tục khởi động...${NC}"
echo ""
