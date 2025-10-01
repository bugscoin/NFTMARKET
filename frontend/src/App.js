import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RainbowKitProvider, getDefaultWallets, connectorsForWallets } from '@rainbow-me/rainbowkit';
import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { bsc, bscTestnet } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';

import '@rainbow-me/rainbowkit/styles.css';
import './styles/premiumDark.css';

// Pages
import Home from './pages/Home';
import Create from './pages/Create';
import MyNFTs from './pages/MyNFTs';
import MyListings from './pages/MyListings';
import NFTDetail from './pages/NFTDetail';
import Exchange from './pages/Exchange';

const { chains, publicClient } = configureChains(
  [bsc, bscTestnet],
  [publicProvider()]
);

const { wallets } = getDefaultWallets({
  appName: 'NFT Marketplace',
  projectId: process.env.REACT_APP_WALLET_CONNECT_PROJECT_ID || 'default',
  chains
});

const connectors = connectorsForWallets([
  ...wallets
]);

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient
});

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.body.classList.add('dark-theme');
  }, []);

  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider chains={chains} theme={{
        radii: {
          modal: '16px',
          actionButton: '12px',
          connectButton: '12px'
        }
      }}>
        <Router>
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<Create />} />
              <Route path="/my-nfts" element={<MyNFTs />} />
              <Route path="/my-listings" element={<MyListings />} />
              <Route path="/nft/:id" element={<NFTDetail />} />
              <Route path="/exchange" element={<Exchange />} />
            </Routes>
          </div>
        </Router>
      </RainbowKitProvider>
    </WagmiConfig>
  );
}

export default App;
