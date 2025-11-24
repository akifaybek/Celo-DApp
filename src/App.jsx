import { useAccount, useBalance, useDisconnect } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { formatEther } from 'viem'
import TokenClaimer from './components/TokenClaimer'
import './App.css'

function App() {
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const { data: balance } = useBalance({
    address: address,
  })

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌱 Celo DApp</h1>
        <p>Decentralized Application on Celo Blockchain</p>
      </header>

      <main className="app-main">
        <div className="wallet-section">
          <ConnectButton />
        </div>

        {isConnected && address && (
          <>
            <div className="wallet-info">
              <div className="info-card">
                <h2>Wallet Information</h2>
                <div className="info-item">
                  <span className="label">Address:</span>
                  <span className="value">{address}</span>
                </div>
                {balance && (
                  <div className="info-item">
                    <span className="label">Balance:</span>
                    <span className="value">
                      {parseFloat(formatEther(balance.value)).toFixed(4)} {balance.symbol}
                    </span>
                  </div>
                )}
                <button 
                  className="disconnect-btn" 
                  onClick={() => disconnect()}
                >
                  Disconnect
                </button>
              </div>
            </div>
            <TokenClaimer />
          </>
        )}

        {!isConnected && (
          <div className="welcome-section">
            <div className="welcome-card">
              <h2>Welcome! 👋</h2>
              <p>Welcome to a dApp running on the Celo blockchain.</p>
              <p>Click the "Connect Wallet" button above to get started.</p>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ on Celo</p>
      </footer>
    </div>
  )
}

export default App
