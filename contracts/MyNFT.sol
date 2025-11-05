// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MyNFT
 * @dev ERC721 NFT with IPFS metadata support
 * Features:
 * - Mint NFTs with IPFS metadata URIs
 * - Transfer NFTs between accounts
 * - Query NFT metadata and ownership
 * - Supports royalty tracking
 */
contract MyNFT is ERC721, ERC721URIStorage, Ownable {
    // Counter for token IDs
    uint256 private _tokenIdCounter;

    // Total number of NFTs minted
    uint256 public totalMinted;

    // Mapping from token ID to minter address
    mapping(uint256 => address) public tokenMinter;

    // Mapping from address to array of owned token IDs
    mapping(address => uint256[]) private _ownedTokens;

    // Events
    event NFTMinted(
        uint256 indexed tokenId,
        address indexed minter,
        address indexed owner,
        string tokenURI
    );

    event NFTTransferred(
        uint256 indexed tokenId,
        address indexed from,
        address indexed to
    );

    constructor() ERC721("MyNFT", "MNFT") Ownable(msg.sender) {
        _tokenIdCounter = 1; // Start from 1
    }

    /**
     * @dev Mint a new NFT with IPFS metadata
     * @param to Address to mint the NFT to
     * @param ipfsURI IPFS URI containing the metadata (e.g., "ipfs://QmXxx...")
     * @return tokenId The ID of the newly minted NFT
     */
    function mintNFT(address to, string memory ipfsURI)
        public
        returns (uint256)
    {
        require(to != address(0), "Cannot mint to zero address");
        require(bytes(ipfsURI).length > 0, "Token URI cannot be empty");

        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;
        totalMinted++;

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, ipfsURI);

        tokenMinter[tokenId] = msg.sender;

        emit NFTMinted(tokenId, msg.sender, to, ipfsURI);

        return tokenId;
    }

    /**
     * @dev Batch mint multiple NFTs
     * @param to Address to mint the NFTs to
     * @param ipfsURIs Array of IPFS URIs
     * @return tokenIds Array of newly minted token IDs
     */
    function batchMintNFT(address to, string[] memory ipfsURIs)
        public
        returns (uint256[] memory)
    {
        uint256[] memory tokenIds = new uint256[](ipfsURIs.length);

        for (uint256 i = 0; i < ipfsURIs.length; i++) {
            tokenIds[i] = mintNFT(to, ipfsURIs[i]);
        }

        return tokenIds;
    }

    /**
     * @dev Transfer NFT to another address
     * @param from Current owner
     * @param to New owner
     * @param tokenId Token ID to transfer
     */
    function transferNFT(address from, address to, uint256 tokenId) public {
        require(ownerOf(tokenId) == from, "From address is not the owner");
        require(msg.sender == from || getApproved(tokenId) == msg.sender || isApprovedForAll(from, msg.sender),
                "Caller is not owner nor approved");

        safeTransferFrom(from, to, tokenId);

        emit NFTTransferred(tokenId, from, to);
    }

    /**
     * @dev Get all token IDs owned by an address
     * @param owner Address to query
     * @return Array of token IDs
     */
    function tokensOfOwner(address owner)
        public
        view
        returns (uint256[] memory)
    {
        return _ownedTokens[owner];
    }

    /**
     * @dev Get total number of tokens owned by an address
     * @param owner Address to query
     * @return Number of tokens owned
     */
    function balanceOf(address owner)
        public
        view
        override(ERC721, IERC721)
        returns (uint256)
    {
        require(owner != address(0), "Query for zero address");
        return _ownedTokens[owner].length;
    }

    /**
     * @dev Get NFT metadata including owner and minter info
     * @param tokenId Token ID to query
     * @return owner Owner address
     * @return minter Minter address
     * @return uri IPFS URI
     */
    function getNFTInfo(uint256 tokenId)
        public
        view
        returns (
            address owner,
            address minter,
            string memory uri
        )
    {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");

        owner = ownerOf(tokenId);
        minter = tokenMinter[tokenId];
        uri = tokenURI(tokenId);
    }

    /**
     * @dev Check if a token exists
     * @param tokenId Token ID to check
     * @return bool True if token exists
     */
    function exists(uint256 tokenId) public view returns (bool) {
        return _ownerOf(tokenId) != address(0);
    }

    /**
     * @dev Remove token from owner's enumeration
     * Internal helper function
     */
    function _removeTokenFromOwnerEnumeration(address from, uint256 tokenId) private {
        uint256[] storage tokens = _ownedTokens[from];
        for (uint256 i = 0; i < tokens.length; i++) {
            if (tokens[i] == tokenId) {
                tokens[i] = tokens[tokens.length - 1];
                tokens.pop();
                break;
            }
        }
    }

    /**
     * @dev Override _update to track token ownership changes
     * This ensures _ownedTokens is updated on ALL transfers
     */
    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        returns (address)
    {
        address from = super._update(to, tokenId, auth);

        // Update _ownedTokens mapping
        if (from != address(0)) {
            // Remove from previous owner
            _removeTokenFromOwnerEnumeration(from, tokenId);
        }

        if (to != address(0)) {
            // Add to new owner
            _ownedTokens[to].push(tokenId);
        }

        return from;
    }

    // Override required functions
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
