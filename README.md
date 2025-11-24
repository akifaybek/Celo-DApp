# 🌱 Celo DApp

A modern, user-friendly decentralized application built on the Celo blockchain. This dApp allows users to connect their wallets and interact with the Celo network seamlessly.

## ✨ Features

- 🔗 **Wallet Connection**: Easy wallet connection using RainbowKit
- 💰 **Balance Display**: Real-time balance viewing for connected wallets
- 📱 **Mobile-Friendly**: Responsive design that works on all devices
- 🎨 **Modern UI**: Beautiful gradient design with glassmorphism effects
- ⚡ **Fast & Lightweight**: Built with Vite for optimal performance
- 🌍 **Multi-Chain Support**: Supports both Celo Mainnet and Alfajores Testnet

## 🚀 Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Blockchain Integration**: 
  - Wagmi v2 (React Hooks for Ethereum)
  - Viem v2 (TypeScript Ethereum Library)
  - RainbowKit (Wallet Connection UI)
- **Styling**: CSS3 with modern design patterns
- **State Management**: React Hooks + TanStack Query

## 📋 Prerequisites

- Node.js 18+ and npm
- A Web3 wallet (MetaMask, Valora, etc.)
- WalletConnect Project ID (get from [cloud.walletconnect.com](https://cloud.walletconnect.com))

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd celo-dapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure WalletConnect**
   - Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
   - Create a new project
   - Copy your Project ID
   - Open `src/config/wallet.js`
   - Replace `YOUR_PROJECT_ID` with your actual Project ID

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
celo-dapp/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # Application entry point
│   ├── index.css        # Global styles
│   └── config/
│       └── wallet.js    # Wallet configuration
├── public/              # Static assets
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies
```

## 🔧 Configuration

### Wallet Configuration

Edit `src/config/wallet.js` to customize:

- **Chains**: Add or remove supported chains
- **Project ID**: Your WalletConnect Project ID
- **App Name**: Your dApp name

### Environment Variables

Create a `.env` file (optional):

```env
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

## 🎯 Usage

1. **Connect Wallet**: Click the "Connect Wallet" button
2. **Select Wallet**: Choose your preferred wallet from the modal
3. **View Balance**: Once connected, see your wallet address and balance
4. **Disconnect**: Click "Bağlantıyı Kes" to disconnect

## 🌐 Supported Networks

- **Celo Alfajores** (Testnet) - Recommended for testing
- **Celo Mainnet** - Production network

## 🧪 Testing

To test on Celo Alfajores:

1. Get testnet tokens from [Celo Faucet](https://faucet.celo.org/)
   - Use wallet address: `0xafcc5541d2dd3821a9ff24bbe8ce205cce95a2dc`
2. Switch your wallet to Alfajores network
3. Connect and interact with the dApp

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Links

- [Celo Documentation](https://docs.celo.org)
- [Wagmi Documentation](https://wagmi.sh)
- [RainbowKit Documentation](https://www.rainbowkit.com)
- [Viem Documentation](https://viem.sh)

## 👨‍💻 Author

Built with ❤️ for the Celo ecosystem

## 🙏 Acknowledgments

- Celo Foundation for the amazing blockchain infrastructure
- RainbowKit team for the beautiful wallet UI
- Wagmi and Viem teams for excellent developer tools

---

**Note**: Make sure to replace `YOUR_PROJECT_ID` in `src/config/wallet.js` before running the application.
