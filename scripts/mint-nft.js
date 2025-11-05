const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

/**
 * Example IPFS URIs for testing
 * In production, you would upload metadata to IPFS first
 *
 * Metadata format (JSON):
 * {
 *   "name": "My NFT #1",
 *   "description": "This is my first NFT",
 *   "image": "ipfs://QmXxx...",
 *   "attributes": [
 *     { "trait_type": "Color", "value": "Blue" },
 *     { "trait_type": "Rarity", "value": "Rare" }
 *   ]
 * }
 */

// Sample IPFS URIs - Using valid format for testing
// NOTE: These are example URIs. For real NFTs, upload your metadata to:
//   - Pinata: https://pinata.cloud
//   - NFT.Storage: https://nft.storage
//   - Web3.Storage: https://web3.storage
const SAMPLE_METADATA = [
  {
    uri: "ipfs://bafkreiaoua5gbigf4l5yqi2k3nv5gqyjpfsxcmy5lr3ntzg7d2uyeysr6q",
    description: "NFT #1 - Geometric Art"
  },
  {
    uri: "ipfs://bafkreig6cmyg4d43epgm3eg4rkupafbqwfqfh7kh3hhcsy7ezxgcsexdpy",
    description: "NFT #2 - Abstract Pattern"
  },
  {
    uri: "ipfs://bafkreihlpurqfymqd2d3uj3twsokji3yrv6awcofftmfvyxrpqhxfyv3e4",
    description: "NFT #3 - Digital Landscape"
  },
  {
    uri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi",
    description: "NFT #4 - Pixel Art"
  },
  {
    uri: "ipfs://QmTy8w65yBXgyfG2ZBg5TrfB2hPjrDQH3RCQFJGkARStJb",
    description: "NFT #5 - Colorful Design"
  }
];

async function main() {
  console.log("\n🎨 Minting NFTs with IPFS metadata...\n");

  // Load contract address
  const addressFile = path.join(__dirname, "../public/mynft-address.json");
  if (!fs.existsSync(addressFile)) {
    console.error("❌ NFT contract not deployed. Run: npx hardhat run scripts/deploy-nft.js --network localhost");
    process.exit(1);
  }

  const { address: nftAddress } = JSON.parse(fs.readFileSync(addressFile, "utf8"));

  // Get contract
  const MyNFT = await hre.ethers.getContractFactory("MyNFT");
  const nft = MyNFT.attach(nftAddress);

  // Get signers
  const [owner, alice, bob, charlie] = await hre.ethers.getSigners();

  console.log("📍 Contract:", nftAddress);
  console.log("👤 Signers:");
  console.log("   Owner:   ", owner.address);
  console.log("   Alice:   ", alice.address);
  console.log("   Bob:     ", bob.address);
  console.log("   Charlie: ", charlie.address);
  console.log("");

  // Mint NFTs to different accounts
  const mintingPlan = [
    { to: owner.address, name: "Owner", count: 2 },
    { to: alice.address, name: "Alice", count: 1 },
    { to: bob.address, name: "Bob", count: 1 },
    { to: charlie.address, name: "Charlie", count: 1 }
  ];

  const allMintedTokens = [];
  let metadataIndex = 0;

  console.log("🖼️  Minting NFTs...\n");

  for (const plan of mintingPlan) {
    console.log(`📤 Minting ${plan.count} NFT(s) for ${plan.name} (${plan.to})...`);

    for (let i = 0; i < plan.count; i++) {
      const metadata = SAMPLE_METADATA[metadataIndex % SAMPLE_METADATA.length];
      metadataIndex++;

      try {
        const tx = await nft.connect(owner).mintNFT(plan.to, metadata.uri);
        const receipt = await tx.wait();

        // Find the NFTMinted event
        const event = receipt.logs.find(log => {
          try {
            return nft.interface.parseLog(log).name === "NFTMinted";
          } catch {
            return false;
          }
        });

        const parsedEvent = nft.interface.parseLog(event);
        const tokenId = parsedEvent.args.tokenId;

        console.log(`   ✅ Token ID ${tokenId}: ${metadata.description}`);
        console.log(`      URI: ${metadata.uri}`);

        allMintedTokens.push({
          tokenId: tokenId.toString(),
          owner: plan.to,
          ownerName: plan.name,
          uri: metadata.uri,
          description: metadata.description
        });

      } catch (error) {
        console.error(`   ❌ Failed to mint: ${error.message}`);
      }
    }
    console.log("");
  }

  // Display summary
  console.log("=".repeat(70));
  console.log("📊 MINTING SUMMARY");
  console.log("=".repeat(70));

  const totalMinted = await nft.totalMinted();
  console.log(`\n🎨 Total NFTs Minted: ${totalMinted}\n`);

  // Check balances
  for (const account of [owner, alice, bob, charlie]) {
    const balance = await nft.balanceOf(account.address);
    const tokens = await nft.tokensOfOwner(account.address);
    const name = account === owner ? "Owner" : account === alice ? "Alice" : account === bob ? "Bob" : "Charlie";

    console.log(`👤 ${name} (${account.address}):`);
    console.log(`   Balance: ${balance} NFT(s)`);
    if (tokens.length > 0) {
      console.log(`   Token IDs: [${tokens.map(t => t.toString()).join(", ")}]`);
    }
    console.log("");
  }

  // Save minted tokens info
  const mintedInfoFile = path.join(__dirname, "../public/minted-nfts.json");
  fs.writeFileSync(
    mintedInfoFile,
    JSON.stringify({ mintedTokens: allMintedTokens, totalMinted: totalMinted.toString() }, null, 2)
  );
  console.log("💾 Minted NFTs info saved to: public/minted-nfts.json\n");

  // Display NFT details
  console.log("=".repeat(70));
  console.log("🖼️  NFT DETAILS");
  console.log("=".repeat(70) + "\n");

  for (const token of allMintedTokens) {
    const [tokenOwner, minter, uri] = await nft.getNFTInfo(token.tokenId);
    console.log(`Token ID: ${token.tokenId}`);
    console.log(`   Owner:       ${tokenOwner}`);
    console.log(`   Minter:      ${minter}`);
    console.log(`   URI:         ${uri}`);
    console.log(`   Description: ${token.description}`);
    console.log("");
  }

  console.log("=".repeat(70));
  console.log("🎉 NFT MINTING COMPLETE!");
  console.log("=".repeat(70));
  console.log("\n🔗 NEXT STEPS:");
  console.log("   1. View NFTs in MetaMask (import contract)");
  console.log("   2. Transfer NFTs: npx hardhat run scripts/transfer-nft.js --network localhost");
  console.log("   3. Check frontend: cd frontend && npm start");
  console.log("\n📝 IPFS GATEWAY:");
  console.log("   View metadata: https://ipfs.io/ipfs/<CID>");
  console.log("   Example: https://ipfs.io/ipfs/QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o");
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
