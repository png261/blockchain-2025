const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("\n🔄 Transferring NFTs between accounts...\n");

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
  console.log("👤 Accounts:");
  console.log("   Owner:   ", owner.address);
  console.log("   Alice:   ", alice.address);
  console.log("   Bob:     ", bob.address);
  console.log("   Charlie: ", charlie.address);
  console.log("");

  // Display initial balances
  console.log("=".repeat(70));
  console.log("📊 INITIAL BALANCES");
  console.log("=".repeat(70) + "\n");

  const accounts = [
    { signer: owner, name: "Owner" },
    { signer: alice, name: "Alice" },
    { signer: bob, name: "Bob" },
    { signer: charlie, name: "Charlie" }
  ];

  for (const account of accounts) {
    const balance = await nft.balanceOf(account.signer.address);
    const tokens = await nft.tokensOfOwner(account.signer.address);
    console.log(`${account.name}: ${balance} NFT(s)`);
    if (tokens.length > 0) {
      console.log(`   Token IDs: [${tokens.map(t => t.toString()).join(", ")}]`);
    }
  }

  // Perform transfers
  console.log("\n" + "=".repeat(70));
  console.log("🔄 PERFORMING TRANSFERS");
  console.log("=".repeat(70) + "\n");

  const transfers = [
    {
      from: owner,
      to: alice,
      fromName: "Owner",
      toName: "Alice",
      tokenIndex: 0
    },
    {
      from: alice,
      to: bob,
      fromName: "Alice",
      toName: "Bob",
      tokenIndex: 0
    },
    {
      from: bob,
      to: charlie,
      fromName: "Bob",
      toName: "Charlie",
      tokenIndex: 0
    }
  ];

  const transferHistory = [];

  for (let i = 0; i < transfers.length; i++) {
    const transfer = transfers[i];

    try {
      // Get tokens owned by 'from' address
      const tokensOwned = await nft.tokensOfOwner(transfer.from.address);

      if (tokensOwned.length === 0) {
        console.log(`⚠️  ${transfer.fromName} has no NFTs to transfer. Skipping...`);
        continue;
      }

      const tokenId = tokensOwned[transfer.tokenIndex];
      const [tokenOwner, minter, uri] = await nft.getNFTInfo(tokenId);

      console.log(`${i + 1}. ${transfer.fromName} → ${transfer.toName}`);
      console.log(`   Token ID: ${tokenId}`);
      console.log(`   Metadata: ${uri}`);

      // Transfer using the transferNFT function
      const tx = await nft.connect(transfer.from).transferNFT(
        transfer.from.address,
        transfer.to.address,
        tokenId
      );
      const receipt = await tx.wait();

      console.log(`   ✅ Transferred! Tx: ${receipt.hash}`);

      transferHistory.push({
        tokenId: tokenId.toString(),
        from: transfer.from.address,
        fromName: transfer.fromName,
        to: transfer.to.address,
        toName: transfer.toName,
        txHash: receipt.hash,
        uri: uri
      });

    } catch (error) {
      console.error(`   ❌ Transfer failed: ${error.message}`);
    }

    console.log("");
  }

  // Display final balances
  console.log("=".repeat(70));
  console.log("📊 FINAL BALANCES");
  console.log("=".repeat(70) + "\n");

  for (const account of accounts) {
    const balance = await nft.balanceOf(account.signer.address);
    const tokens = await nft.tokensOfOwner(account.signer.address);
    console.log(`${account.name}: ${balance} NFT(s)`);
    if (tokens.length > 0) {
      console.log(`   Token IDs: [${tokens.map(t => t.toString()).join(", ")}]`);

      // Show details for each token
      for (const tokenId of tokens) {
        const [tokenOwner, minter, uri] = await nft.getNFTInfo(tokenId);
        console.log(`   - Token ${tokenId}: ${uri.substring(0, 50)}...`);
      }
    }
    console.log("");
  }

  // Save transfer history
  const historyFile = path.join(__dirname, "../public/nft-transfer-history.json");
  fs.writeFileSync(
    historyFile,
    JSON.stringify({ transfers: transferHistory }, null, 2)
  );
  console.log("💾 Transfer history saved to: public/nft-transfer-history.json\n");

  // Test approve and transferFrom
  console.log("=".repeat(70));
  console.log("🔐 TESTING APPROVE & TRANSFER FROM");
  console.log("=".repeat(70) + "\n");

  try {
    // Charlie approves Bob to transfer one of their NFTs
    const charlieTokens = await nft.tokensOfOwner(charlie.address);
    if (charlieTokens.length > 0) {
      const tokenId = charlieTokens[0];

      console.log(`1. Charlie approves Bob for Token ID ${tokenId}`);
      const approveTx = await nft.connect(charlie).approve(bob.address, tokenId);
      await approveTx.wait();
      console.log(`   ✅ Approved!`);

      const approved = await nft.getApproved(tokenId);
      console.log(`   Approved address: ${approved}\n`);

      // Bob transfers from Charlie to Alice
      console.log(`2. Bob transfers Token ID ${tokenId} from Charlie to Alice`);
      const transferTx = await nft.connect(bob).transferNFT(
        charlie.address,
        alice.address,
        tokenId
      );
      await transferTx.wait();
      console.log(`   ✅ Transferred!\n`);

      // Verify new owner
      const newOwner = await nft.ownerOf(tokenId);
      console.log(`   New owner of Token ${tokenId}: ${newOwner}`);
      console.log(`   Expected: ${alice.address}`);
      console.log(`   Match: ${newOwner === alice.address ? "✅" : "❌"}\n`);
    }
  } catch (error) {
    console.error(`❌ Approve/TransferFrom test failed: ${error.message}\n`);
  }

  // Final summary
  console.log("=".repeat(70));
  console.log("🎉 TRANSFER TESTS COMPLETE!");
  console.log("=".repeat(70));
  console.log("\n📋 SUMMARY:");
  console.log(`   Total Transfers: ${transferHistory.length}`);
  console.log(`   Total NFTs: ${await nft.totalMinted()}`);
  console.log("\n🔗 NEXT STEPS:");
  console.log("   1. View NFTs in MetaMask");
  console.log("   2. Check frontend: cd frontend && npm start");
  console.log("   3. Import NFT contract in MetaMask:");
  console.log(`      Address: ${nftAddress}`);
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
