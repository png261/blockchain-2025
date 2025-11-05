import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './NFTApp.css';

// Import NFT contract data
let nftAddressData, nftABI;
try {
  nftAddressData = require('./mynft-address.json');
  nftABI = require('./MyNFT.json');
} catch (error) {
  console.log('NFT contract files not found. Deploy the NFT contract first.');
}

function NFTApp() {
  // Hardhat test accounts with names
  const TEST_ACCOUNTS = [
    { name: 'Owner', address: '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266' },
    { name: 'Alice', address: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8' },
    { name: 'Bob', address: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC' },
    { name: 'Charlie', address: '0x90F79bf6EB2c4f870365E785982E1f101E93b906' },
    { name: 'David', address: '0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65' },
    { name: 'Emma', address: '0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc' },
    { name: 'Frank', address: '0x976EA74026E726554dB657fA54763abd0C3a0aa9' },
    { name: 'Grace', address: '0x14dC79964da2C08b23698B3D3cc7Ca32193d9955' },
    { name: 'Henry', address: '0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f' },
    { name: 'Ivy', address: '0xa0Ee7A142d267C1f36714E4a8F75612F20a79720' },
  ];

  // State
  const [account, setAccount] = useState('');
  const [nftContract, setNftContract] = useState(null);
  const [activeTab, setActiveTab] = useState('view');
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });
  const [chainIdError, setChainIdError] = useState(null);

  // NFT states
  const [myNFTs, setMyNFTs] = useState([]);
  const [allNFTs, setAllNFTs] = useState([]);
  const [totalMinted, setTotalMinted] = useState('0');
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('my'); // 'my' or 'all'

  // Form states
  const [mintToAddress, setMintToAddress] = useState('');
  const [mintIPFSUri, setMintIPFSUri] = useState('');
  const [transferTokenId, setTransferTokenId] = useState('');
  const [transferToAddress, setTransferToAddress] = useState('');
  const [queryTokenId, setQueryTokenId] = useState('');
  const [tokenInfo, setTokenInfo] = useState(null);

  // Dropdown mode states
  const [useMintDropdown, setUseMintDropdown] = useState(true);
  const [useTransferDropdown, setUseTransferDropdown] = useState(true);

  // Show alert
  const showAlert = (message, type = 'info') => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 5000);
  };

  // Check Chain ID
  useEffect(() => {
    const checkChainId = async () => {
      if (window.ethereum) {
        try {
          const chainId = await window.ethereum.request({ method: 'eth_chainId' });
          const chainIdDecimal = parseInt(chainId, 16);
          const expectedChainId = 6666;

          if (chainIdDecimal !== expectedChainId) {
            setChainIdError({
              current: chainIdDecimal,
              expected: expectedChainId
            });
          }
        } catch (error) {
          console.error('Error checking chain ID:', error);
        }
      }
    };
    checkChainId();
  }, []);

  // Auto-switch Chain ID
  const requestSwitchChain = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x1a0a' }],
      });
      setChainIdError(null);
      showAlert('✅ Switched to Chain ID 6666!', 'success');
      setTimeout(() => window.location.reload(), 1000);
    } catch (switchError) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: '0x1a0a',
              chainName: 'Hardhat Local (6666)',
              rpcUrls: ['http://127.0.0.1:8545'],
              nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 }
            }],
          });
          setChainIdError(null);
          showAlert('✅ Network added and switched!', 'success');
          setTimeout(() => window.location.reload(), 1000);
        } catch (addError) {
          showAlert('❌ Failed to add network', 'error');
        }
      }
    }
  };

  // Connect Wallet
  const connectWallet = async () => {
    if (!window.ethereum) {
      showAlert('❌ Please install MetaMask!', 'error');
      return;
    }

    if (!nftAddressData || !nftABI) {
      showAlert('❌ NFT contract not deployed. Run: npx hardhat run scripts/deploy-nft.js --network localhost', 'error');
      return;
    }

    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      const nft = new ethers.Contract(nftAddressData.address, nftABI.abi, signer);

      setAccount(accounts[0]);
      setNftContract(nft);

      // Load data
      await loadNFTData(nft, accounts[0]);

      showAlert('✅ Wallet connected!', 'success');
    } catch (error) {
      console.error('Connection error:', error);
      showAlert('❌ Failed to connect wallet', 'error');
    }
  };

  // Helper function to fetch metadata from IPFS
  const fetchMetadata = async (uri) => {
    try {
      // Convert ipfs:// to https gateway
      const httpUrl = uri.replace('ipfs://', 'https://ipfs.io/ipfs/');
      const response = await fetch(httpUrl, { timeout: 5000 });
      if (response.ok) {
        const metadata = await response.json();

        // Also convert image URL if it uses ipfs:// format
        if (metadata && metadata.image) {
          if (metadata.image.startsWith('ipfs://')) {
            metadata.image = metadata.image.replace('ipfs://', 'https://ipfs.io/ipfs/');
          }
          // If it's already https://ipfs.io format, keep it as is
        }

        return metadata;
      }
    } catch (error) {
      console.log('Could not fetch metadata:', error);
    }
    return null;
  };

  // Load NFT data
  const loadNFTData = async (contract, userAddress) => {
    try {
      setLoading(true);

      // Get total minted
      const total = await contract.totalMinted();
      setTotalMinted(total.toString());

      // Get user's NFTs
      const tokenIds = await contract.tokensOfOwner(userAddress);
      const nfts = [];

      for (const tokenId of tokenIds) {
        const [owner, minter, uri] = await contract.getNFTInfo(tokenId);

        // Try to fetch metadata
        const metadata = await fetchMetadata(uri);

        nfts.push({
          tokenId: tokenId.toString(),
          owner,
          minter,
          uri,
          metadata,
          image: metadata?.image || null,
          name: metadata?.name || `NFT #${tokenId.toString()}`,
          description: metadata?.description || ''
        });
      }

      setMyNFTs(nfts);
      setLoading(false);
    } catch (error) {
      console.error('Error loading NFT data:', error);
      setLoading(false);
    }
  };

  // Load ALL NFTs in the system
  const loadAllNFTs = async () => {
    if (!nftContract) {
      showAlert('❌ Please connect wallet first', 'error');
      return;
    }

    try {
      setLoading(true);
      showAlert('⏳ Loading all NFTs...', 'info');

      const total = await nftContract.totalMinted();
      const totalNum = parseInt(total.toString());
      const nfts = [];

      // Load all NFTs from token ID 1 to totalMinted
      for (let i = 1; i <= totalNum; i++) {
        try {
          const [owner, minter, uri] = await nftContract.getNFTInfo(i);

          // Try to fetch metadata
          const metadata = await fetchMetadata(uri);

          nfts.push({
            tokenId: i.toString(),
            owner,
            minter,
            uri,
            metadata,
            image: metadata?.image || null,
            name: metadata?.name || `NFT #${i}`,
            description: metadata?.description || ''
          });
        } catch (error) {
          console.log(`Token ${i} does not exist or error loading it`);
        }
      }

      setAllNFTs(nfts);
      setViewMode('all');
      setLoading(false);
      showAlert(`✅ Loaded ${nfts.length} NFT(s)!`, 'success');
    } catch (error) {
      console.error('Error loading all NFTs:', error);
      showAlert('❌ Failed to load NFTs', 'error');
      setLoading(false);
    }
  };

  // Mint NFT
  const handleMint = async () => {
    if (!nftContract) {
      showAlert('❌ Please connect wallet first', 'error');
      return;
    }

    if (!mintToAddress || !mintIPFSUri) {
      showAlert('❌ Please fill in all fields', 'error');
      return;
    }

    try {
      setLoading(true);
      showAlert('⏳ Minting NFT...', 'info');

      const tx = await nftContract.mintNFT(mintToAddress, mintIPFSUri);
      const receipt = await tx.wait();

      showAlert('✅ NFT minted successfully!', 'success');

      // Reload data
      await loadNFTData(nftContract, account);

      setMintToAddress('');
      setMintIPFSUri('');
      setLoading(false);
    } catch (error) {
      console.error('Mint error:', error);
      showAlert(`❌ Mint failed: ${error.message}`, 'error');
      setLoading(false);
    }
  };

  // Transfer NFT
  const handleTransfer = async () => {
    if (!nftContract) {
      showAlert('❌ Please connect wallet first', 'error');
      return;
    }

    if (!transferTokenId || !transferToAddress) {
      showAlert('❌ Please fill in all fields', 'error');
      return;
    }

    try {
      setLoading(true);
      showAlert('⏳ Transferring NFT...', 'info');

      const tx = await nftContract.transferNFT(account, transferToAddress, transferTokenId);
      await tx.wait();

      showAlert('✅ NFT transferred successfully!', 'success');

      // Reload data
      await loadNFTData(nftContract, account);

      setTransferTokenId('');
      setTransferToAddress('');
      setLoading(false);
    } catch (error) {
      console.error('Transfer error:', error);
      showAlert(`❌ Transfer failed: ${error.message}`, 'error');
      setLoading(false);
    }
  };

  // Query NFT Info
  const handleQuery = async () => {
    if (!nftContract) {
      showAlert('❌ Please connect wallet first', 'error');
      return;
    }

    if (!queryTokenId) {
      showAlert('❌ Please enter token ID', 'error');
      return;
    }

    try {
      setLoading(true);
      const [owner, minter, uri] = await nftContract.getNFTInfo(queryTokenId);

      setTokenInfo({
        tokenId: queryTokenId,
        owner,
        minter,
        uri
      });

      setLoading(false);
    } catch (error) {
      console.error('Query error:', error);
      showAlert(`❌ Query failed: ${error.message}`, 'error');
      setTokenInfo(null);
      setLoading(false);
    }
  };

  // Refresh data
  const refreshData = async () => {
    if (nftContract && account) {
      await loadNFTData(nftContract, account);
      showAlert('✅ Data refreshed!', 'success');
    }
  };

  // Import NFT to MetaMask
  const importNFTToMetaMask = async (tokenId) => {
    if (!window.ethereum) {
      showAlert('❌ MetaMask not installed', 'error');
      return;
    }

    if (!nftAddressData) {
      showAlert('❌ Contract address not found', 'error');
      return;
    }

    try {
      showAlert('⏳ Adding NFT to MetaMask...', 'info');

      const wasAdded = await window.ethereum.request({
        method: 'wallet_watchAsset',
        params: {
          type: 'ERC721',
          options: {
            address: nftAddressData.address,
            tokenId: tokenId.toString(),
          },
        },
      });

      if (wasAdded) {
        showAlert(`✅ NFT #${tokenId} added to MetaMask!`, 'success');
      } else {
        showAlert('⚠️ NFT import was cancelled', 'info');
      }
    } catch (error) {
      console.error('Error importing NFT:', error);
      showAlert(`❌ Failed to import: ${error.message}`, 'error');
    }
  };

  // Import all owned NFTs to MetaMask
  const importAllNFTs = async () => {
    if (myNFTs.length === 0) {
      showAlert('❌ No NFTs to import', 'error');
      return;
    }

    showAlert(`⏳ Importing ${myNFTs.length} NFT(s) to MetaMask...`, 'info');

    let successCount = 0;
    for (const nft of myNFTs) {
      try {
        const wasAdded = await window.ethereum.request({
          method: 'wallet_watchAsset',
          params: {
            type: 'ERC721',
            options: {
              address: nftAddressData.address,
              tokenId: nft.tokenId,
            },
          },
        });

        if (wasAdded) {
          successCount++;
        }

        // Small delay between requests
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`Failed to import NFT #${nft.tokenId}:`, error);
      }
    }

    if (successCount > 0) {
      showAlert(`✅ Successfully imported ${successCount} NFT(s) to MetaMask!`, 'success');
    } else {
      showAlert('⚠️ No NFTs were imported', 'info');
    }
  };

  return (
    <div className="nft-app">
      {/* Chain ID Warning */}
      {chainIdError && (
        <div className="chain-id-warning">
          <h3>⚠️ Wrong Chain ID</h3>
          <p>Current: {chainIdError.current} | Expected: {chainIdError.expected}</p>
          <button onClick={requestSwitchChain} className="btn-switch">
            🔄 Switch to Chain ID 6666
          </button>
        </div>
      )}

      {/* Alert */}
      {alert.show && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}

      {/* Header */}
      <div className="nft-header">
        <h1>🖼️ NFT Gallery - ERC721</h1>
        {!account ? (
          <button onClick={connectWallet} className="btn-connect">
            🔗 Connect Wallet
          </button>
        ) : (
          <div className="connected-info">
            <span>👤 {account.substring(0, 6)}...{account.substring(38)}</span>
            <button onClick={refreshData} className="btn-refresh">🔄</button>
          </div>
        )}
      </div>

      {/* Contract Info */}
      {nftAddressData && (
        <div className="contract-info">
          <p>📍 Contract: {nftAddressData.address}</p>
          <p>🎨 Total Minted: {totalMinted} NFTs</p>
        </div>
      )}

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === 'view' ? 'active' : ''}
          onClick={() => setActiveTab('view')}
        >
          👁️ My NFTs
        </button>
        <button
          className={activeTab === 'mint' ? 'active' : ''}
          onClick={() => setActiveTab('mint')}
        >
          🎨 Mint NFT
        </button>
        <button
          className={activeTab === 'transfer' ? 'active' : ''}
          onClick={() => setActiveTab('transfer')}
        >
          🔄 Transfer
        </button>
        <button
          className={activeTab === 'query' ? 'active' : ''}
          onClick={() => setActiveTab('query')}
        >
          🔍 Query
        </button>
      </div>

      {/* Content */}
      <div className="tab-content">
        {/* View My NFTs */}
        {activeTab === 'view' && (
          <div className="nft-view">
            <div className="nft-view-header">
              <h2>
                {viewMode === 'my' ? `My NFT Collection (${myNFTs.length})` : `All NFTs in System (${allNFTs.length})`}
              </h2>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    setViewMode('my');
                    if (nftContract && account) {
                      loadNFTData(nftContract, account);
                    }
                  }}
                  className={viewMode === 'my' ? 'btn-import-all' : 'btn-view-ipfs'}
                  style={{ fontSize: '14px', padding: '8px 16px' }}
                >
                  👤 My NFTs
                </button>
                <button
                  onClick={loadAllNFTs}
                  className={viewMode === 'all' ? 'btn-import-all' : 'btn-view-ipfs'}
                  style={{ fontSize: '14px', padding: '8px 16px' }}
                >
                  🌐 All NFTs
                </button>
                {viewMode === 'my' && myNFTs.length > 0 && (
                  <button
                    onClick={importAllNFTs}
                    className="btn-import-metamask"
                    title="Import all NFTs to MetaMask"
                    style={{ fontSize: '14px', padding: '8px 16px' }}
                  >
                    🦊 Import to MetaMask
                  </button>
                )}
              </div>
            </div>
            {loading ? (
              <p>Loading...</p>
            ) : viewMode === 'my' && myNFTs.length === 0 ? (
              <p className="empty-state">You don't own any NFTs yet. Mint one!</p>
            ) : viewMode === 'all' && allNFTs.length === 0 ? (
              <p className="empty-state">No NFTs have been minted yet. Click the button above to load them!</p>
            ) : (
              <div className="nft-grid">
                {(viewMode === 'my' ? myNFTs : allNFTs).map((nft) => (
                  <div key={nft.tokenId} className="nft-card">
                    <div className="nft-id">{nft.name || `Token #${nft.tokenId}`}</div>
                    {nft.image ? (
                      <img
                        src={nft.image}
                        alt={nft.name}
                        className="nft-image"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div
                      className="nft-image-placeholder"
                      style={{ display: nft.image ? 'none' : 'flex' }}
                    >
                      🖼️
                    </div>
                    <div className="nft-info">
                      {nft.description && (
                        <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '12px' }}>
                          {nft.description}
                        </p>
                      )}
                      {viewMode === 'all' && (
                        <p style={{ fontSize: '12px', color: '#059669', marginBottom: '8px', fontWeight: 'bold' }}>
                          Owner: {nft.owner.substring(0, 6)}...{nft.owner.substring(38)}
                        </p>
                      )}
                      <p className="nft-uri">{nft.uri.substring(0, 35)}...</p>
                      <div className="nft-actions">
                        <a
                          href={nft.uri.replace('ipfs://', 'https://ipfs.io/ipfs/')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-view-ipfs"
                        >
                          View Metadata
                        </a>
                        <button
                          onClick={() => importNFTToMetaMask(nft.tokenId)}
                          className="btn-import-metamask"
                          title="Import to MetaMask"
                        >
                          Add to MetaMask
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Mint NFT */}
        {activeTab === 'mint' && (
          <div className="nft-mint">
            <h2>Mint New NFT</h2>

            <div className="form-group">
              <div className="label-with-toggle">
                <label>Mint To Address:</label>
                <button
                  onClick={() => setUseMintDropdown(!useMintDropdown)}
                  className="btn-toggle-input"
                  type="button"
                >
                  {useMintDropdown ? '⌨️ Manual Entry' : '📋 Use Dropdown'}
                </button>
              </div>

              {useMintDropdown ? (
                <select
                  value={mintToAddress}
                  onChange={(e) => setMintToAddress(e.target.value)}
                  className="address-dropdown"
                >
                  <option value="">-- Select Address --</option>
                  <option value={account} disabled={!account}>
                    📍 Current Wallet ({account ? `${account.substring(0, 6)}...${account.substring(38)}` : 'Not connected'})
                  </option>
                  <optgroup label="Test Accounts">
                    {TEST_ACCOUNTS.map((acc) => (
                      <option key={acc.address} value={acc.address}>
                        {acc.name} - {acc.address.substring(0, 6)}...{acc.address.substring(38)}
                      </option>
                    ))}
                  </optgroup>
                </select>
              ) : (
                <input
                  type="text"
                  placeholder="0x..."
                  value={mintToAddress}
                  onChange={(e) => setMintToAddress(e.target.value)}
                />
              )}
            </div>

            <div className="form-group">
              <label>IPFS URI:</label>
              <input
                type="text"
                placeholder="ipfs://QmXxx..."
                value={mintIPFSUri}
                onChange={(e) => setMintIPFSUri(e.target.value)}
              />
              <small>Example: ipfs://bafkreiaoua5gbigf4l5yqi2k3nv5gqyjpfsxcmy5lr3ntzg7d2uyeysr6q</small>
            </div>

            <button
              onClick={handleMint}
              disabled={loading}
              className="btn-action"
            >
              {loading ? '⏳ Minting...' : '🎨 Mint NFT'}
            </button>

            <div className="info-box">
              <h4>📝 How to use IPFS:</h4>
              <ol>
                <li>Create metadata JSON file with NFT info</li>
                <li>Upload to IPFS (use Pinata, NFT.Storage, etc.)</li>
                <li>Get IPFS CID (e.g., QmXxx...)</li>
                <li>Use URI format: ipfs://YOUR_CID</li>
              </ol>
              <p><strong>📖 Guide:</strong> See CREATE_YOUR_OWN_NFT_METADATA.md</p>
            </div>
          </div>
        )}

        {/* Transfer NFT */}
        {activeTab === 'transfer' && (
          <div className="nft-transfer">
            <h2>Transfer NFT</h2>

            <div className="form-group">
              <label>Token ID:</label>
              {myNFTs.length > 0 ? (
                <select
                  value={transferTokenId}
                  onChange={(e) => setTransferTokenId(e.target.value)}
                  className="address-dropdown"
                >
                  <option value="">-- Select Token ID --</option>
                  {myNFTs.map((nft) => (
                    <option key={nft.tokenId} value={nft.tokenId}>
                      Token #{nft.tokenId} - {nft.uri.substring(0, 30)}...
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  placeholder="1"
                  value={transferTokenId}
                  onChange={(e) => setTransferTokenId(e.target.value)}
                />
              )}
              {myNFTs.length === 0 && (
                <small>You don't own any NFTs. Connect wallet or mint one first.</small>
              )}
            </div>

            <div className="form-group">
              <div className="label-with-toggle">
                <label>To Address:</label>
                <button
                  onClick={() => setUseTransferDropdown(!useTransferDropdown)}
                  className="btn-toggle-input"
                  type="button"
                >
                  {useTransferDropdown ? '⌨️ Manual Entry' : '📋 Use Dropdown'}
                </button>
              </div>

              {useTransferDropdown ? (
                <select
                  value={transferToAddress}
                  onChange={(e) => setTransferToAddress(e.target.value)}
                  className="address-dropdown"
                >
                  <option value="">-- Select Address --</option>
                  <optgroup label="Test Accounts">
                    {TEST_ACCOUNTS.filter(acc => acc.address !== account).map((acc) => (
                      <option key={acc.address} value={acc.address}>
                        {acc.name} - {acc.address.substring(0, 6)}...{acc.address.substring(38)}
                      </option>
                    ))}
                  </optgroup>
                </select>
              ) : (
                <input
                  type="text"
                  placeholder="0x..."
                  value={transferToAddress}
                  onChange={(e) => setTransferToAddress(e.target.value)}
                />
              )}
            </div>

            <button
              onClick={handleTransfer}
              disabled={loading}
              className="btn-action"
            >
              {loading ? '⏳ Transferring...' : '🔄 Transfer NFT'}
            </button>
          </div>
        )}

        {/* Query NFT */}
        {activeTab === 'query' && (
          <div className="nft-query">
            <h2>Query NFT Info</h2>
            <div className="form-group">
              <label>Token ID:</label>
              <input
                type="text"
                placeholder="1"
                value={queryTokenId}
                onChange={(e) => setQueryTokenId(e.target.value)}
              />
            </div>
            <button
              onClick={handleQuery}
              disabled={loading}
              className="btn-action"
            >
              🔍 Query
            </button>

            {tokenInfo && (
              <div className="query-result">
                <h3>Token #{tokenInfo.tokenId}</h3>
                <div className="result-row">
                  <span className="label">Owner:</span>
                  <span className="value">{tokenInfo.owner}</span>
                </div>
                <div className="result-row">
                  <span className="label">Minter:</span>
                  <span className="value">{tokenInfo.minter}</span>
                </div>
                <div className="result-row">
                  <span className="label">URI:</span>
                  <span className="value uri">{tokenInfo.uri}</span>
                </div>
                <a
                  href={tokenInfo.uri.replace('ipfs://', 'https://ipfs.io/ipfs/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-view-ipfs"
                >
                  View Metadata on IPFS
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default NFTApp;
