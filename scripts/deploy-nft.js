const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("\n🚀 Deploying MyNFT contract...\n");

  // Get signers
  const [deployer] = await hre.ethers.getSigners();
  console.log("📍 Deploying with account:", deployer.address);
  console.log("💰 Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());

  // Deploy MyNFT
  const MyNFT = await hre.ethers.getContractFactory("MyNFT");
  const nft = await MyNFT.deploy();
  await nft.waitForDeployment();

  const nftAddress = await nft.getAddress();
  console.log("\n✅ MyNFT deployed to:", nftAddress);

  // Get contract info
  const name = await nft.name();
  const symbol = await nft.symbol();
  const totalMinted = await nft.totalMinted();

  console.log("📝 Contract Info:");
  console.log("   Name:", name);
  console.log("   Symbol:", symbol);
  console.log("   Total Minted:", totalMinted.toString());
  console.log("   Owner:", deployer.address);

  // Save contract address and ABI to files
  const contractsDir = path.join(__dirname, "../public");
  const frontendDir = path.join(__dirname, "../frontend/src");

  // Create directories if they don't exist
  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  // Save address
  const addressData = {
    address: nftAddress,
    deployer: deployer.address,
    chainId: (await hre.ethers.provider.getNetwork()).chainId.toString(),
    deployedAt: new Date().toISOString()
  };

  fs.writeFileSync(
    path.join(contractsDir, "mynft-address.json"),
    JSON.stringify(addressData, null, 2)
  );

  // Save ABI
  const artifact = await hre.artifacts.readArtifact("MyNFT");
  fs.writeFileSync(
    path.join(contractsDir, "MyNFT.json"),
    JSON.stringify(artifact, null, 2)
  );

  // Copy to frontend directory
  if (fs.existsSync(frontendDir)) {
    fs.writeFileSync(
      path.join(frontendDir, "mynft-address.json"),
      JSON.stringify(addressData, null, 2)
    );
    fs.writeFileSync(
      path.join(frontendDir, "MyNFT.json"),
      JSON.stringify(artifact, null, 2)
    );
    console.log("\n✅ Contract files copied to frontend/src/");
  }

  console.log("\n📦 Contract files saved:");
  console.log("   - public/mynft-address.json");
  console.log("   - public/MyNFT.json");

  console.log("\n" + "=".repeat(70));
  console.log("🎉 NFT CONTRACT DEPLOYMENT COMPLETE!");
  console.log("=".repeat(70));
  console.log("\n📋 SUMMARY:");
  console.log("   Contract:  MyNFT (MNFT)");
  console.log("   Address:   " + nftAddress);
  console.log("   Chain ID:  6666");
  console.log("   Network:   Hardhat Local");
  console.log("\n🔗 NEXT STEPS:");
  console.log("   1. Mint NFTs: npx hardhat run scripts/mint-nft.js --network localhost");
  console.log("   2. Transfer: npx hardhat run scripts/transfer-nft.js --network localhost");
  console.log("   3. Frontend: cd frontend && npm start");
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
