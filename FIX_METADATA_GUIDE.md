# 🔧 Fix Your Metadata - Quick Guide

## ❌ Your Original metadata.json (WRONG)

```json
{
    image: ipfs://bafybeic2o5oprsn6qtfvmu36jo7y66sz5mi7fpkybytt6zhaasdejms4wi
}
```

### Problems:
1. ❌ `image` needs quotes → `"image"`
2. ❌ Missing `"name"` field
3. ❌ Missing `"description"` field

---

## ✅ Fixed metadata.json (CORRECT)

### Option 1: Using `ipfs://` format (Recommended)
```json
{
  "name": "My NFT #1",
  "description": "My awesome NFT",
  "image": "ipfs://bafybeic2o5oprsn6qtfvmu36jo7y66sz5mi7fpkybytt6zhaasdejms4wi"
}
```

### Option 2: Using HTTPS gateway URL (Also works!)
```json
{
  "name": "My NFT #1",
  "description": "My awesome NFT",
  "image": "https://ipfs.io/ipfs/bafybeic2o5oprsn6qtfvmu36jo7y66sz5mi7fpkybytt6zhaasdejms4wi"
}
```

### Fixed:
1. ✅ All keys have quotes
2. ✅ Added `"name"` field
3. ✅ Added `"description"` field
4. ✅ Valid JSON format
5. ✅ Image can use either `ipfs://` or `https://` format

---

## 🚀 Next Steps

### 1. Re-upload Fixed Metadata

Since you changed the file, you need to **upload it again to IPFS**:

```bash
1. Go to https://pinata.cloud (or your IPFS service)
2. Upload the FIXED metadata.json
3. Get the NEW CID (it will be different!)
4. Use the NEW CID to mint
```

### 2. Mint with New CID

```bash
1. Open http://localhost:3000
2. Click "🖼️ NFT"
3. Go to "Mint NFT" tab
4. Enter NEW metadata CID: ipfs://YOUR_NEW_CID
5. Click "Mint NFT"
```

### 3. Check Result

```bash
1. Go to "My NFTs" tab
2. Click refresh (🔄)
3. You should now see:
   ✅ NFT name: "My NFT #1"
   ✅ Description: "My awesome NFT"
   ✅ Image displayed
```

---

## 📋 Proper JSON Format

### Required Fields:
```json
{
  "name": "Required - NFT name",
  "description": "Required - NFT description",
  "image": "Required - ipfs://YOUR_IMAGE_CID"
}
```

### Optional Fields:
```json
{
  "name": "My NFT #1",
  "description": "Description here",
  "image": "ipfs://QmImageCID",
  "attributes": [
    {
      "trait_type": "Color",
      "value": "Blue"
    }
  ],
  "external_url": "https://yourwebsite.com"
}
```

---

## 🎯 JSON Rules

### All Keys Must Have Quotes
```json
// ❌ WRONG
{
  name: "My NFT"
}

// ✅ CORRECT
{
  "name": "My NFT"
}
```

### All Strings Must Have Quotes
```json
// ❌ WRONG
{
  "name": My NFT
}

// ✅ CORRECT
{
  "name": "My NFT"
}
```

---

## 🧪 Test Your JSON

### Online Validator
```
1. Go to: https://jsonlint.com
2. Paste your metadata
3. Click "Validate JSON"
4. Should say: "Valid JSON" ✅
```

---

## 🔍 Verify Image URL

Before uploading metadata, test your image URL:

```
https://ipfs.io/ipfs/bafybeic2o5oprsn6qtfvmu36jo7y66sz5mi7fpkybytt6zhaasdejms4wi
```

**Should display your image in browser!**

If it doesn't load:
- Wait a few minutes (IPFS propagation)
- Try different gateway: https://gateway.pinata.cloud/ipfs/YOUR_CID
- Make sure image was uploaded correctly

---

## 📝 Complete Example

### Step 1: Upload Image
```
File: my-nft.png
Uploaded to: Pinata
Image CID: bafybeic2o5oprsn6qtfvmu36jo7y66sz5mi7fpkybytt6zhaasdejms4wi
```

### Step 2: Create metadata.json
```json
{
  "name": "My Cool NFT",
  "description": "This is my first NFT on the blockchain",
  "image": "ipfs://bafybeic2o5oprsn6qtfvmu36jo7y66sz5mi7fpkybytt6zhaasdejms4wi",
  "attributes": [
    {
      "trait_type": "Type",
      "value": "Digital Art"
    },
    {
      "trait_type": "Rarity",
      "value": "Rare"
    }
  ]
}
```

### Step 3: Validate JSON
```
✅ All keys have quotes
✅ All values properly formatted
✅ Valid JSON structure
```

### Step 4: Upload metadata.json
```
Uploaded to: Pinata
Metadata CID: QmNewMetadataCID123
```

### Step 5: Mint NFT
```
Use: ipfs://QmNewMetadataCID123
```

---

## 🎯 Quick Checklist

- [ ] Image uploaded to IPFS ✅
- [ ] Image CID copied
- [ ] metadata.json created with:
  - [ ] `"name"` field
  - [ ] `"description"` field
  - [ ] `"image"` field with image CID
  - [ ] All keys have quotes
  - [ ] Valid JSON (test at jsonlint.com)
- [ ] metadata.json uploaded to IPFS
- [ ] Metadata CID copied
- [ ] Mint NFT with metadata CID

---

## 🆘 Still Not Showing?

### Debug Steps:

**1. Check metadata URL:**
```
https://ipfs.io/ipfs/YOUR_METADATA_CID
Should show JSON with image CID
```

**2. Check image URL from metadata:**
```
https://ipfs.io/ipfs/YOUR_IMAGE_CID
Should show your image
```

**3. Check browser console:**
```
F12 → Console tab
Look for errors
```

**4. Refresh the page:**
```
Hard refresh: Ctrl+Shift+R (Windows/Linux)
Or: Cmd+Shift+R (Mac)
```

**5. Re-fetch NFT data:**
```
Click the 🔄 refresh button in "My NFTs" tab
```

---

## ✅ Summary

### Your Issue:
- Invalid JSON format (missing quotes)
- Missing required fields

### Solution:
1. ✅ Fixed metadata.json (I already did this!)
2. Re-upload fixed file to IPFS
3. Get NEW metadata CID
4. Mint NFT with NEW CID
5. Image should now appear!

---

**Your metadata.json is now fixed! Upload it to IPFS again and mint with the new CID!** 🎨✨
