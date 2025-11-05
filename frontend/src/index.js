import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import NFTApp from './NFTApp';
import reportWebVitals from './reportWebVitals';

// Create a simple router component
function AppRouter() {
  const [currentApp, setCurrentApp] = React.useState('erc20');

  return (
    <div>
      {/* App Switcher */}
      <div style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        zIndex: 1000,
        display: 'flex',
        gap: '10px'
      }}>
        <button
          onClick={() => setCurrentApp('erc20')}
          style={{
            padding: '10px 20px',
            background: currentApp === 'erc20' ? '#4c6ef5' : '#e9ecef',
            color: currentApp === 'erc20' ? 'white' : '#495057',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🪙 ERC20
        </button>
        <button
          onClick={() => setCurrentApp('nft')}
          style={{
            padding: '10px 20px',
            background: currentApp === 'nft' ? '#4c6ef5' : '#e9ecef',
            color: currentApp === 'nft' ? 'white' : '#495057',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🖼️ NFT
        </button>
      </div>

      {/* Render selected app */}
      {currentApp === 'erc20' ? <App /> : <NFTApp />}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
