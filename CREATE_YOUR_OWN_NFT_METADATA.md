# 🎨 Create Your Own NFT Metadata on IPFS

## 📋 Overview

This guide shows you how to create and upload your own NFT metadata to IPFS, so you can mint NFTs with custom images and attributes.

---

## 🚀 Quick Start: 3 Easy Steps

1. **Create metadata JSON file**
2. **Upload to IPFS** (using Pinata, NFT.Storage, or Web3.Storage)
3. **Mint NFT** with your IPFS URI

---

## 📝 Step 1: Create Metadata JSON

### Basic Metadata Structure

Create a file named `metadata.json`:

```json
{
  "name": "My Awesome NFT #1",
  "description": "This is my first custom NFT on the blockchain!",
  "image": "ipfs://QmYourImageCID",
  "attributes": [
    {
      "trait_type": "Background",
      "value": "Blue"
    },
    {
      "trait_type": "Rarity",
      "value": "Legendary"
    },
    {
      "trait_type": "Power",
      "value": "100"
    }
  ]
}
```

### Metadata Fields Explained

| Field | Required | Description |
|-------|----------|-------------|
| `name` | Yes | Name of your NFT (e.g., "Cool Cat #1234") |
| `description` | Yes | Description of your NFT |
| `image` | Yes | IPFS URI of the image (e.g., "ipfs://QmXxx...") |
| `attributes` | No | Array of traits/properties |
| `external_url` | No | Link to external website |
| `animation_url` | No | IPFS URI for video/audio/3D file |

### Example Metadata Templates

#### Template 1: Simple NFT
```json
{
  "name": "Crypto Pixel #42",
  "description": "A unique 8-bit pixel art character",
  "image": "ipfs://bafkreiaoua5gbigf4l5yqi2k3nv5gqyjpfsxcmy5lr3ntzg7d2uyeysr6q",
  "attributes": [
    {
      "trait_type": "Type",
      "value": "Pixel Art"
    },
    {
      "trait_type": "Color Scheme",
      "value": "Neon"
    }
  ]
}
```

#### Template 2: Collectible with Stats
```json
{
  "name": "Battle Hero #789",
  "description": "A powerful warrior from the crypto realm",
  "image": "ipfs://YOUR_IMAGE_CID",
  "attributes": [
    {
      "trait_type": "Class",
      "value": "Warrior"
    },
    {
      "trait_type": "Level",
      "value": 50,
      "display_type": "number"
    },
    {
      "trait_type": "Health",
      "value": 95,
      "max_value": 100,
      "display_type": "boost_percentage"
    },
    {
      "trait_type": "Attack",
      "value": 850,
      "display_type": "number"
    }
  ]
}
```

#### Template 3: Art Collection
```json
{
  "name": "Abstract Dreams #12",
  "description": "A mesmerizing abstract digital artwork exploring the boundaries of color and form",
  "image": "ipfs://YOUR_IMAGE_CID",
  "external_url": "https://yourwebsite.com/nft/12",
  "attributes": [
    {
      "trait_type": "Artist",
      "value": "CryptoCreator"
    },
    {
      "trait_type": "Style",
      "value": "Abstract"
    },
    {
      "trait_type": "Year",
      "value": "2024"
    },
    {
      "trait_type": "Edition",
      "value": "Limited"
    }
  ]
}
```

---

## 🖼️ Step 2: Prepare Your Image

### Image Requirements

**Recommended:**
- Format: PNG, JPG, GIF, or SVG
- Size: 500x500px to 2000x2000px
- File size: Under 10MB
- Square aspect ratio (1:1)

### Image Ideas

1. **Digital Art** - Create in Photoshop, Illustrator, or Procreate
2. **Pixel Art** - Use tools like Aseprite or Piskel
3. **3D Renders** - Export from Blender or Cinema 4D
4. **Photos** - Your own photography
5. **Generated Art** - Use AI tools like Midjourney, DALL-E

---

## 📤 Step 3: Upload to IPFS

### Option A: Pinata (Recommended)

**1. Sign up**
```
Visit: https://pinata.cloud
Click "Sign Up" (Free tier available)
```

**2. Upload Image**
```
Dashboard → Upload
Select your image file
Click "Upload"
Copy the CID (e.g., QmXxx...)
```

**3. Update Metadata**
```json
{
  "image": "ipfs://YOUR_IMAGE_CID_HERE"
}
```

**4. Upload Metadata**
```
Dashboard → Upload
Select your metadata.json
Click "Upload"
Copy the metadata CID
```

**5. Use in Contract**
```
Your IPFS URI: ipfs://YOUR_METADATA_CID
```

### Option B: NFT.Storage

**1. Sign up**
```
Visit: https://nft.storage
Click "Get Started" (Free forever)
```

**2. Get API Key**
```
Dashboard → API Keys
Create New Key
Copy your API key
```

**3. Upload Files**

Using the web interface:
```
Dashboard → Files → Upload
Upload image first
Upload metadata.json second
Copy the IPFS URI
```

Or use CLI:
```bash
npm install -g nft.storage
nft.storage upload metadata.json
```

### Option C: Web3.Storage

**1. Sign up**
```
Visit: https://web3.storage
Create account (Free 1TB storage)
```

**2. Upload**
```
Files → Upload
Drag and drop your files
Get IPFS CID
```

---

## 🎯 Step 4: Mint Your NFT

### Using Web Interface

```
1. Open http://localhost:3000
2. Click "🖼️ NFT" button
3. Go to "Mint NFT" tab
4. Enter details:
   - Mint To: Your wallet address
   - IPFS URI: ipfs://YOUR_METADATA_CID
5. Click "Mint NFT"
6. Approve in MetaMask
```

### Using Scripts

Edit `scripts/mint-nft.js` and add your metadata:

```javascript
const SAMPLE_METADATA = [
  {
    uri: "ipfs://YOUR_METADATA_CID",
    description: "Your NFT Description"
  }
];
```

Then run:
```bash
npx hardhat run scripts/mint-nft.js --network localhost
```

---

## 🧪 Testing Your Metadata

### Test IPFS URI

**Gateway URLs:**
```
https://ipfs.io/ipfs/YOUR_CID
https://gateway.pinata.cloud/ipfs/YOUR_CID
https://YOUR_CID.ipfs.dweb.link
```

### Verify Metadata

Open in browser and check:
- ✅ Valid JSON format
- ✅ All fields present
- ✅ Image CID is correct
- ✅ Attributes display properly

---

## 📊 Example Workflow

### Complete Example: From Start to Finish

**1. Create image** (my-nft-image.png)
```
Created in Photoshop
Size: 1000x1000px
Saved as PNG
```

**2. Upload image to Pinata**
```
Uploaded: my-nft-image.png
CID: QmXK8zBr7cPxYqwm4jRH9xJqbZNk7dKSTPvN9Y6qR7Qw3e
```

**3. Create metadata.json**
```json
{
  "name": "My First NFT",
  "description": "This is my first NFT!",
  "image": "ipfs://QmXK8zBr7cPxYqwm4jRH9xJqbZNk7dKSTPvN9Y6qR7Qw3e",
  "attributes": [
    {
      "trait_type": "Creator",
      "value": "Me"
    },
    {
      "trait_type": "Date",
      "value": "2024"
    }
  ]
}
```

**4. Upload metadata.json to Pinata**
```
Uploaded: metadata.json
CID: QmYZ9ABC123def456GHI789jkl012MNO345pqr678STU901
```

**5. Mint NFT**
```
IPFS URI: ipfs://QmYZ9ABC123def456GHI789jkl012MNO345pqr678STU901
Mint via web interface or script
Success! Token ID: 1
```

**6. View in MetaMask**
```
Click "🦊 Import" button
NFT appears in MetaMask!
```

---

## 🛠️ Tools & Resources

### Image Creation
- **Photoshop** - https://www.adobe.com/photoshop
- **GIMP** (Free) - https://www.gimp.org
- **Canva** (Free) - https://www.canva.com
- **Pixlr** (Free) - https://pixlr.com
- **Aseprite** (Pixel Art) - https://www.aseprite.org

### IPFS Services
- **Pinata** - https://pinata.cloud (Free 1GB)
- **NFT.Storage** - https://nft.storage (Free unlimited)
- **Web3.Storage** - https://web3.storage (Free 1TB)
- **Fleek** - https://fleek.co

### Metadata Tools
- **JSON Formatter** - https://jsonformatter.org
- **NFT Metadata Generator** - Various online tools
- **OpenSea Metadata Standards** - https://docs.opensea.io/docs/metadata-standards

### Image Generators (AI)
- **Midjourney** - https://midjourney.com
- **DALL-E** - https://openai.com/dall-e-2
- **Stable Diffusion** - https://stability.ai
- **Leonardo.ai** - https://leonardo.ai

---

## ❗ Common Issues

### Issue 1: Invalid JSON Format
```
Error: Unexpected token in JSON
```
**Solution:** Use JSON validator (jsonlint.com)

### Issue 2: Image Not Loading
```
Image shows broken icon
```
**Solution:**
- Check image CID is correct
- Try different IPFS gateway
- Make sure image was uploaded successfully

### Issue 3: CID Not Found
```
404 Not Found on IPFS gateway
```
**Solution:**
- Wait a few minutes for propagation
- Pin your file on multiple services
- Use Pinata or NFT.Storage for better availability

### Issue 4: Metadata Not Updating in MetaMask
```
Old metadata still showing
```
**Solution:**
- Refresh MetaMask
- Switch network and switch back
- IPFS content is immutable - you need a new CID for changes

---

## 🎯 Best Practices

### ✅ Do's
- ✅ Use high-quality images
- ✅ Keep file sizes reasonable (<10MB)
- ✅ Pin your files on reliable IPFS services
- ✅ Use descriptive names and descriptions
- ✅ Include relevant attributes
- ✅ Test your IPFS URIs before minting
- ✅ Keep backups of your metadata

### ❌ Don'ts
- ❌ Don't use http:// links (use ipfs://)
- ❌ Don't upload copyrighted content
- ❌ Don't use giant file sizes
- ❌ Don't forget to pin on IPFS
- ❌ Don't use temporary/free IPFS gateways for permanent storage

---

## 📚 Additional Resources

### Documentation
- IPFS Best Practices: https://docs.ipfs.tech/how-to/best-practices-for-nft-data/
- OpenSea Metadata: https://docs.opensea.io/docs/metadata-standards
- NFT School: https://nftschool.dev

### Example Collections
- Bored Ape metadata format
- CryptoPunks structure
- Azuki metadata examples

---

## ✨ Summary

**Steps to create your NFT:**
1. Create image (PNG, JPG, etc.)
2. Upload image to IPFS → Get image CID
3. Create metadata.json with image CID
4. Upload metadata.json to IPFS → Get metadata CID
5. Mint NFT with: `ipfs://METADATA_CID`
6. Import to MetaMask and enjoy!

**Time Required:** 15-30 minutes for first NFT

**Cost:** FREE (using free IPFS services)

---

**Now you can create unlimited custom NFTs! 🎨✨**

Start with a simple one, then get creative! The possibilities are endless.
