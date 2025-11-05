const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("\n🚀 Deploying TokenSale contract...\n");

  // Get token address
  const addressPath = path.join(__dirname, "../public/contract-address.json");
  const addressData = JSON.parse(fs.readFileSync(addressPath, "utf8"));
  const tokenAddress = addressData.address;

  console.log("MyToken Address:", tokenAddress);

  // Deploy TokenSale
  // Price: 0.001 ETH per 1 MTK (1 token = 1e18 wei)
  // So: 1e18 wei of token costs 0.001 ETH = 1e15 wei
  // tokenPrice = 1e15 wei per 1e18 token wei = 1e15 / 1e18 = 0.001
  const tokenPrice = BigInt("1000000000000000"); // 0.001 ETH in wei

  const TokenSale = await hre.ethers.getContractFactory("TokenSale");
  const tokenSale = await TokenSale.deploy(tokenAddress, tokenPrice);
  await tokenSale.waitForDeployment();

  console.log("TokenSale deployed to:", await tokenSale.getAddress());
  console.log("Token Price: 0.001 ETH per 1 MTK");

  // Transfer tokens to TokenSale contract for sale
  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const token = MyToken.attach(tokenAddress);

  const saleAmount = BigInt("100000") * BigInt(10 ** 18); // 100,000 MTK
  console.log("\n📤 Transferring 100,000 MTK to TokenSale contract...");
  
  const saleAddress = await tokenSale.getAddress();
  const tx = await token.transfer(saleAddress, saleAmount);
  await tx.wait();

  const saleBalance = await token.balanceOf(saleAddress);
  console.log("✅ TokenSale contract balance:", (Number(saleBalance) / 1e18).toFixed(2), "MTK");

  // Save TokenSale address
  const saleAddressData = {
    address: saleAddress,
    tokenPrice: tokenPrice.toString(),
    tokenPriceETH: "0.001"
  };

  const publicPath = path.join(__dirname, "../public");
  const frontendPath = path.join(__dirname, "../frontend/src");

  // Save to public
  fs.writeFileSync(
    path.join(publicPath, "tokensale-address.json"),
    JSON.stringify(saleAddressData, null, 2)
  );

  // Copy TokenSale ABI
  const artifactPath = path.join(__dirname, "../artifacts/contracts/TokenSale.sol/TokenSale.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  fs.writeFileSync(
    path.join(publicPath, "TokenSale.json"),
    JSON.stringify(artifact, null, 2)
  );

  // Copy to frontend
  fs.writeFileSync(
    path.join(frontendPath, "tokensale-address.json"),
    JSON.stringify(saleAddressData, null, 2)
  );
  fs.writeFileSync(
    path.join(frontendPath, "TokenSale.json"),
    JSON.stringify(artifact, null, 2)
  );

  console.log("\n✅ TokenSale address saved to public/tokensale-address.json");
  console.log("✅ TokenSale ABI saved to public/TokenSale.json");
  console.log("✅ Files copied to frontend/src/");

  console.log("\n" + "=".repeat(70));
  console.log("📊 DEPLOYMENT SUMMARY");
  console.log("=".repeat(70));
  console.log("Token Address:     ", tokenAddress);
  console.log("TokenSale Address: ", saleAddress);
  console.log("Price:             ", "1 MTK = 0.001 ETH");
  console.log("Available for sale:", "100,000 MTK");
  console.log("=".repeat(70));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
