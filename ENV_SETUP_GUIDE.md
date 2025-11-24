# 🔐 Environment Variables Setup Guide

This guide explains how to get the required values for your `.env` file when working with Hardhat and Celo.

## 📋 Required Values

### 1. PRIVATE_KEY

**What it is:** Your wallet's private key (used to sign transactions)

**How to get it:**

#### Option A: From MetaMask
1. Open MetaMask extension
2. Click the three dots (⋮) next to your account
3. Select "Account details"
4. Click "Show private key"
5. Enter your password
6. Copy the private key (starts with `0x`)

⚠️ **SECURITY WARNING:** Never share your private key! Only use a test wallet for development.

#### Option B: Create a new test wallet
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then add `0x` prefix:
```
0x + [the hex string you got]
```

### 2. MNEMONIC (Seed Phrase)

**What it is:** 12 or 24-word recovery phrase for your wallet

**How to get it:**

#### From MetaMask:
1. Open MetaMask
2. Click account icon (top right)
3. Select "Settings"
4. Click "Security & Privacy"
5. Click "Reveal Secret Recovery Phrase"
6. Enter password
7. Copy the 12 words (keep them safe!)

**Example format:**
```
word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12
```

### 3. CELOSCAN_API_KEY

**What it is:** API key for verifying contracts on Celoscan (optional but recommended)

**How to get it:**

1. Go to [Celoscan](https://celoscan.io/)
2. Click "Sign In" (top right)
3. Create an account or sign in
4. Go to [API-KEYs page](https://celoscan.io/myapikey)
5. Click "Add" to create a new API key
6. Give it a name (e.g., "My Project")
7. Copy the API key

**Note:** For Alfajores testnet, use [Alfajores Celoscan](https://alfajores.celoscan.io/)

## 🚀 Quick Setup Steps

### Step 1: Create .env file

```bash
# In your project root
touch .env
```

### Step 2: Add your values

```env
# Your wallet private key (for signing transactions)
PRIVATE_KEY=0xYourPrivateKeyHere

# Your wallet mnemonic (12-word phrase)
MNEMONIC="word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12"

# Celoscan API key (for contract verification)
CELOSCAN_API_KEY=YourApiKeyHere
```

### Step 3: Get testnet tokens

Before deploying, you need testnet CELO:

1. Go to [Celo Faucet](https://faucet.celo.org/)
2. Enter your wallet address
3. Request testnet tokens
4. Wait for tokens to arrive

## ⚠️ Security Best Practices

1. **Never commit .env to Git**
   - Already in `.gitignore` ✅
   - Use `.env.example` for templates

2. **Use separate wallets**
   - Development: Test wallet with minimal funds
   - Production: Secure wallet with proper backup

3. **Never share private keys**
   - Keep them secret
   - Use environment variables
   - Don't hardcode in source code

4. **Use testnet for development**
   - Alfajores testnet is free
   - No real money at risk

## 📝 Example .env file

```env
# Development wallet (testnet only!)
PRIVATE_KEY=0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
MNEMONIC="test word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12"
CELOSCAN_API_KEY=ABC123XYZ789

# Optional: Custom RPC URLs
CELO_RPC_URL=https://forno.celo.org
ALFAJORES_RPC_URL=https://alfajores-forno.celo-testnet.org
```

## 🔍 Verify Your Setup

After setting up, test with:

```bash
# Check if variables are loaded (in Hardhat)
npx hardhat accounts
```

## 📚 Additional Resources

- [Celo Documentation](https://docs.celo.org)
- [Hardhat Documentation](https://hardhat.org/docs)
- [MetaMask Guide](https://metamask.io/faqs/)
- [Celoscan API Docs](https://docs.celoscan.io/)

## ❓ Troubleshooting

**Problem:** "Invalid private key"
- **Solution:** Make sure it starts with `0x` and is 66 characters long

**Problem:** "Invalid mnemonic"
- **Solution:** Check for typos, ensure 12 words separated by spaces

**Problem:** "Insufficient funds"
- **Solution:** Get testnet tokens from [Celo Faucet](https://faucet.celo.org/)

---

**Remember:** Always use test wallets for development! 🛡️

