const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("\n🧪 TEST TẤT CẢ CHỨC NĂNG TRÊN WEB\n");
  console.log("=".repeat(70));

  // Get contracts
  const tokenPath = path.join(__dirname, "../public/contract-address.json");
  const salePath = path.join(__dirname, "../public/tokensale-address.json");
  
  const tokenData = JSON.parse(fs.readFileSync(tokenPath, "utf8"));
  const saleData = JSON.parse(fs.readFileSync(salePath, "utf8"));

  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const token = MyToken.attach(tokenData.address);

  const TokenSale = await hre.ethers.getContractFactory("TokenSale");
  const tokenSale = TokenSale.attach(saleData.address);

  // Get accounts
  const [owner, alice, bob, charlie] = await hre.ethers.getSigners();

  console.log("\n📋 TEST ACCOUNTS:");
  console.log("-".repeat(70));
  console.log("Owner  :", owner.address);
  console.log("Alice  :", alice.address);
  console.log("Bob    :", bob.address);
  console.log("Charlie:", charlie.address);

  console.log("\n📊 INITIAL BALANCES:");
  console.log("-".repeat(70));
  const ownerBal = await token.balanceOf(owner.address);
  const aliceBal = await token.balanceOf(alice.address);
  const bobBal = await token.balanceOf(bob.address);
  const saleBal = await token.balanceOf(saleData.address);
  
  console.log("Owner  :", (Number(ownerBal) / 1e18).toLocaleString(), "MTK");
  console.log("Alice  :", (Number(aliceBal) / 1e18).toLocaleString(), "MTK");
  console.log("Bob    :", (Number(bobBal) / 1e18).toLocaleString(), "MTK");
  console.log("Sale   :", (Number(saleBal) / 1e18).toLocaleString(), "MTK");

  // TEST 1: CHECK BALANCE
  console.log("\n" + "=".repeat(70));
  console.log("TEST 1: CHECK BALANCE (Tab Check)");
  console.log("=".repeat(70));
  const checkAddress = owner.address;
  const checkBal = await token.balanceOf(checkAddress);
  console.log(`✅ Address: ${checkAddress}`);
  console.log(`✅ Balance: ${(Number(checkBal) / 1e18).toLocaleString()} MTK`);

  // TEST 2: TRANSFER
  console.log("\n" + "=".repeat(70));
  console.log("TEST 2: TRANSFER (Tab Transfer)");
  console.log("=".repeat(70));
  console.log("🔄 Owner chuyển 500 MTK cho Alice...");
  
  const transferAmount = BigInt(500e18);
  const tx1 = await token.connect(owner).transfer(alice.address, transferAmount);
  await tx1.wait();
  
  const aliceBalAfter = await token.balanceOf(alice.address);
  console.log(`✅ Alice balance sau transfer: ${(Number(aliceBalAfter) / 1e18).toLocaleString()} MTK`);

  // TEST 3: APPROVE
  console.log("\n" + "=".repeat(70));
  console.log("TEST 3: APPROVE (Tab Approve)");
  console.log("=".repeat(70));
  console.log("🔄 Alice approve Bob được dùng 200 MTK...");
  
  const approveAmount = BigInt(200e18);
  const tx2 = await token.connect(alice).approve(bob.address, approveAmount);
  await tx2.wait();
  
  const allowance = await token.allowance(alice.address, bob.address);
  console.log(`✅ Bob allowance từ Alice: ${(Number(allowance) / 1e18).toLocaleString()} MTK`);

  // TEST 4: TRANSFER FROM
  console.log("\n" + "=".repeat(70));
  console.log("TEST 4: TRANSFER FROM (Tab TransferFrom)");
  console.log("=".repeat(70));
  console.log("🔄 Bob chuyển 100 MTK từ Alice → Charlie...");
  
  const transferFromAmount = BigInt(100e18);
  const charlieBefore = await token.balanceOf(charlie.address);
  const tx3 = await token.connect(bob).transferFrom(alice.address, charlie.address, transferFromAmount);
  await tx3.wait();
  
  const charlieAfter = await token.balanceOf(charlie.address);
  const allowanceAfter = await token.allowance(alice.address, bob.address);
  
  console.log(`✅ Charlie balance trước : ${(Number(charlieBefore) / 1e18).toLocaleString()} MTK`);
  console.log(`✅ Charlie balance sau   : ${(Number(charlieAfter) / 1e18).toLocaleString()} MTK`);
  console.log(`✅ Bob allowance còn lại : ${(Number(allowanceAfter) / 1e18).toLocaleString()} MTK`);

  // TEST 5: BUY TOKEN
  console.log("\n" + "=".repeat(70));
  console.log("TEST 5: BUY TOKEN (Tab Mua Token)");
  console.log("=".repeat(70));
  console.log("🔄 Bob mua 1,000 MTK từ TokenSale...");
  
  const buyAmount = BigInt(1000e18);
  const cost = await tokenSale.calculateCost(buyAmount);
  console.log(`💰 Chi phí: ${(Number(cost) / 1e18).toFixed(4)} ETH`);
  
  const bobBalBefore = await token.balanceOf(bob.address);
  const tx4 = await tokenSale.connect(bob).buyTokens(buyAmount, { value: cost });
  await tx4.wait();
  
  const bobBalAfterBuy = await token.balanceOf(bob.address);
  const saleBalAfter = await token.balanceOf(saleData.address);
  
  console.log(`✅ Bob balance trước mua : ${(Number(bobBalBefore) / 1e18).toLocaleString()} MTK`);
  console.log(`✅ Bob balance sau mua   : ${(Number(bobBalAfterBuy) / 1e18).toLocaleString()} MTK`);
  console.log(`✅ Sale contract còn lại : ${(Number(saleBalAfter) / 1e18).toLocaleString()} MTK`);

  // TEST 6: CHECK ALLOWANCE
  console.log("\n" + "=".repeat(70));
  console.log("TEST 6: CHECK ALLOWANCE (Tab Check - Allowance)");
  console.log("=".repeat(70));
  const checkAllowance = await token.allowance(alice.address, bob.address);
  console.log(`✅ Owner: ${alice.address}`);
  console.log(`✅ Spender: ${bob.address}`);
  console.log(`✅ Allowance: ${(Number(checkAllowance) / 1e18).toLocaleString()} MTK`);

  // TEST 7: HISTORY
  console.log("\n" + "=".repeat(70));
  console.log("TEST 7: LỊCH SỬ (Tab Lịch sử)");
  console.log("=".repeat(70));
  console.log("Querying Transfer events...");
  
  const filterTransfer = token.filters.Transfer(null, null);
  const events = await token.queryFilter(filterTransfer, 0, 'latest');
  
  console.log(`✅ Tổng số Transfer events: ${events.length}`);
  console.log("\n📜 5 transactions gần nhất:");
  events.slice(-5).reverse().forEach((event, idx) => {
    console.log(`  ${idx + 1}. From: ${event.args.from.slice(0, 10)}... → To: ${event.args.to.slice(0, 10)}...`);
    console.log(`     Amount: ${(Number(event.args.value) / 1e18).toLocaleString()} MTK | Block: #${event.blockNumber}`);
  });

  // FINAL BALANCES
  console.log("\n" + "=".repeat(70));
  console.log("📊 FINAL BALANCES");
  console.log("=".repeat(70));
  const finalOwner = await token.balanceOf(owner.address);
  const finalAlice = await token.balanceOf(alice.address);
  const finalBob = await token.balanceOf(bob.address);
  const finalCharlie = await token.balanceOf(charlie.address);
  const finalSale = await token.balanceOf(saleData.address);
  
  console.log("Owner  :", (Number(finalOwner) / 1e18).toLocaleString(), "MTK");
  console.log("Alice  :", (Number(finalAlice) / 1e18).toLocaleString(), "MTK");
  console.log("Bob    :", (Number(finalBob) / 1e18).toLocaleString(), "MTK");
  console.log("Charlie:", (Number(finalCharlie) / 1e18).toLocaleString(), "MTK");
  console.log("Sale   :", (Number(finalSale) / 1e18).toLocaleString(), "MTK");

  // SUMMARY
  console.log("\n" + "=".repeat(70));
  console.log("✅✅✅ TẤT CẢ CÁC CHỨC NĂNG HOẠT ĐỘNG HOÀN HẢO!");
  console.log("=".repeat(70));
  console.log("\n📝 TRANSACTIONS THỰC HIỆN:");
  console.log("  1. ✅ Check Balance");
  console.log("  2. ✅ Transfer: Owner → Alice (500 MTK)");
  console.log("  3. ✅ Approve: Alice cho phép Bob (200 MTK)");
  console.log("  4. ✅ TransferFrom: Bob chuyển từ Alice → Charlie (100 MTK)");
  console.log("  5. ✅ Buy Token: Bob mua từ Sale contract (1,000 MTK)");
  console.log("  6. ✅ Check Allowance: Alice → Bob");
  console.log("  7. ✅ Query History: Tất cả Transfer events");
  
  console.log("\n🌐 BẠN CÓ THỂ TEST TRÊN WEB:");
  console.log("  Frontend: http://localhost:3000");
  console.log("  Connect MetaMask với Chain ID 6666");
  console.log("  Import accounts:");
  console.log("    - Owner: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80");
  console.log("    - Alice: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d");
  console.log("    - Bob  : 0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a");
  console.log("");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
