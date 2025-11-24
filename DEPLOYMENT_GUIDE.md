# 🚀 Token Claimer Deployment Guide

This guide will help you deploy the ClaimToken contract to Celo Alfajores testnet and connect it to your frontend.

## 📋 Prerequisites

1. **Testnet CELO tokens** - Get from [Celo Faucet](https://faucet.celo.org/)
2. **Private Key** - Your wallet's private key (test wallet only!)
3. **Celoscan API Key** (optional) - For contract verification

## 🔧 Step 1: Set Up Environment Variables

1. **Create `.env` file** in project root:
   ```bash
   cp .env.example .env
   ```

2. **Add your values** to `.env`:
   ```env
   PRIVATE_KEY=0xYourPrivateKeyHere
   CELOSCAN_API_KEY=YourApiKeyHere
   ```

   ⚠️ **IMPORTANT:** Use a test wallet, never your main wallet!

## 📝 Step 2: Deploy the Contract

### Compile the contract:
```bash
npm run compile
```

### Deploy to Alfajores testnet:
```bash
npm run deploy:alfajores
```

You should see output like:
```
Deploying ClaimToken contract...
ClaimToken deployed to: 0x1234567890abcdef1234567890abcdef12345678
Network: alfajores
```

**Copy the contract address!** You'll need it in the next step.

## 🔗 Step 3: Connect Frontend to Contract

1. **Open** `src/components/TokenClaimer.jsx`

2. **Find this line** (around line 7):
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000'
   ```

3. **Replace** with your deployed contract address:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678' // Your deployed address
   ```

4. **Save the file**

## ✅ Step 4: Test It!

1. **Start the dev server**:
   ```bash
   npm run dev
   ```

2. **Open** http://localhost:5173

3. **Connect your wallet** (make sure it's on Alfajores testnet)

4. **Click "Claim 10 Tokens"**

5. **Approve the transaction** in your wallet

6. **Wait for confirmation** - You should see your token balance update!

## 🔍 Verify Contract (Optional)

To verify your contract on Celoscan:

```bash
npx hardhat verify --network alfajores <CONTRACT_ADDRESS>
```

Example:
```bash
npx hardhat verify --network alfajores 0x1234567890abcdef1234567890abcdef12345678
```

## 📊 Contract Details

- **Token Name:** Claim Token
- **Token Symbol:** CLAIM
- **Claim Amount:** 10 tokens (with 18 decimals = 10 * 10^18)
- **One-time claim:** Each wallet can only claim once

## 🐛 Troubleshooting

### "Insufficient funds"
- Get testnet CELO from [Celo Faucet](https://faucet.celo.org/)

### "Contract not deployed yet" warning
- Make sure you updated `CLAIM_TOKEN_ADDRESS` in `TokenClaimer.jsx`

### "You have already claimed"
- This is normal! Each wallet can only claim once
- Try with a different wallet to test again

### Transaction fails
- Make sure you're on Alfajores testnet
- Check you have enough CELO for gas fees
- Verify contract address is correct

## 📝 Deployment Info Template

After deployment, save this information:

```json
{
  "network": "alfajores",
  "contractAddress": "0x...",
  "deployer": "0x...",
  "deploymentDate": "2025-11-24",
  "transactionHash": "0x..."
}
```

## 🎯 Next Steps

After successful deployment:
1. ✅ Contract deployed
2. ✅ Frontend connected
3. ✅ Test claim functionality
4. ✅ Ready for production!

---

**Need help?** Check the [Celo Documentation](https://docs.celo.org) or ask in [Celo Discord](https://discord.gg/celo)

