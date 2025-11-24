# 🚀 Step-by-Step Guide for Karmagape Submission

Follow these steps in order to prepare your project for submission.

## 📋 Step 1: Get WalletConnect Project ID (REQUIRED)

### Why?
Your dApp needs this to connect wallets. Without it, the app won't work.

### How to get it:

1. **Go to WalletConnect Cloud**
   - Visit: https://cloud.walletconnect.com
   - Sign up or log in

2. **Create a new project**
   - Click "Create New Project"
   - Project Name: `Celo DApp` (or any name)
   - Click "Create"

3. **Copy your Project ID**
   - You'll see a Project ID (looks like: `abc123def456...`)
   - Copy it

4. **Add it to your project**
   - Open: `src/config/wallet.js`
   - Find: `projectId: 'YOUR_PROJECT_ID'`
   - Replace `YOUR_PROJECT_ID` with your actual Project ID
   - Save the file

**Example:**
```javascript
projectId: 'abc123def456ghi789jkl012mno345pqr678', // Your actual ID
```

---

## 📋 Step 2: Test Your App Locally

### Test that everything works:

1. **Start development server**
   ```bash
   npm run dev
   ```

2. **Open in browser**
   - Go to: http://localhost:5173
   - You should see your dApp

3. **Test wallet connection**
   - Click "Connect Wallet"
   - Select a wallet (MetaMask, etc.)
   - Connect your wallet
   - Check if address and balance show correctly

4. **Test disconnect**
   - Click "Disconnect"
   - Should return to welcome screen

✅ **If everything works, continue to Step 3**

---

## 📋 Step 3: Build for Production

### Make sure the build works:

1. **Stop dev server** (Ctrl+C if running)

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Check for errors**
   - Should see: `✓ built in X.XXs`
   - If errors, fix them before continuing

✅ **Build successful? Continue to Step 4**

---

## 📋 Step 4: Initialize Git Repository

### Set up version control:

1. **Initialize Git** (if not already done)
   ```bash
   git init
   ```

2. **Add all files**
   ```bash
   git add .
   ```

3. **Make first commit**
   ```bash
   git commit -m "Initial commit: Celo DApp ready for submission"
   ```

---

## 📋 Step 5: Create GitHub Repository

### Push to GitHub:

1. **Create new repository on GitHub**
   - Go to: https://github.com/new
   - Repository name: `celo-dapp` (or your choice)
   - Description: "A modern decentralized application built on Celo blockchain"
   - Make it **Public** (for submission)
   - **Don't** initialize with README (we already have one)
   - Click "Create repository"

2. **Connect and push**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/celo-dapp.git
   git branch -M main
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your GitHub username)

✅ **Repository created and pushed? Continue to Step 6**

---

## 📋 Step 6: Deploy Your App (Optional but Recommended)

### Choose a platform:

### Option A: Vercel (Recommended - Easiest)

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Sign up with GitHub

2. **Import your project**
   - Click "Add New" → "Project"
   - Import from GitHub
   - Select your `celo-dapp` repository
   - Click "Deploy"

3. **Get your live URL**
   - Wait for deployment (1-2 minutes)
   - Copy the URL (e.g., `celo-dapp.vercel.app`)

### Option B: Netlify

1. **Go to Netlify**
   - Visit: https://netlify.com
   - Sign up with GitHub

2. **Deploy**
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub
   - Select repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy"

### Option C: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts**
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

✅ **Got your live URL? Save it for Step 7**

---

## 📋 Step 7: Take Screenshots

### You need 2-3 screenshots:

1. **Main screen** (before wallet connection)
   - Welcome message visible
   - "Connect Wallet" button visible

2. **Connected screen** (after wallet connection)
   - Wallet address visible
   - Balance visible
   - "Disconnect" button visible

3. **Mobile view** (optional but nice)
   - Show responsive design on mobile

### How to take screenshots:
- **Mac**: Cmd + Shift + 4
- **Windows**: Win + Shift + S
- **Browser**: Right-click → Inspect → Device toolbar → Take screenshot

✅ **Screenshots ready? Continue to Step 8**

---

## 📋 Step 8: Fill Karmagape Submission Form

### Prepare this information:

1. **Project Name**
   - `Celo DApp`

2. **Project Description**
   - Copy from your README.md (the "Features" and description sections)

3. **GitHub Repository URL**
   - `https://github.com/YOUR_USERNAME/celo-dapp`

4. **Live Demo URL**
   - Your deployed URL (from Step 6)
   - Or: "Not deployed yet" if you skipped deployment

5. **Video Demo** (Optional)
   - Record a short video showing:
     - Opening the app
     - Connecting wallet
     - Viewing balance
   - Upload to YouTube or similar
   - Add link

6. **Screenshots**
   - Upload the 2-3 screenshots from Step 7

7. **Technology Stack**
   - React, Vite, Wagmi, Viem, RainbowKit, Celo

8. **Celo Features Used**
   - Wallet Connection
   - Balance Display
   - Multi-chain Support (Alfajores + Mainnet)

9. **Project Category**
   - Choose: Developer Tools, DeFi, or Other

---

## 📋 Step 9: Final Checklist

### Before submitting, verify:

- [ ] WalletConnect Project ID added to `src/config/wallet.js`
- [ ] App tested locally and works
- [ ] Build successful (`npm run build`)
- [ ] All files committed to Git
- [ ] Pushed to GitHub
- [ ] README.md is complete and in English
- [ ] All UI text is in English
- [ ] Screenshots taken
- [ ] Live demo URL ready (or marked as not deployed)
- [ ] Submission form filled out

---

## 🎯 Quick Command Reference

```bash
# 1. Test locally
npm run dev

# 2. Build
npm run build

# 3. Git setup (if new)
git init
git add .
git commit -m "Ready for submission"

# 4. Connect to GitHub
git remote add origin https://github.com/YOUR_USERNAME/celo-dapp.git
git push -u origin main

# 5. Deploy (Vercel - easiest)
# Just go to vercel.com and import from GitHub
```

---

## ❓ Troubleshooting

### Problem: WalletConnect not working
- **Solution:** Make sure Project ID is correct in `src/config/wallet.js`

### Problem: Build fails
- **Solution:** Run `npm install` again, check for errors

### Problem: Can't push to GitHub
- **Solution:** Make sure you're logged in: `git config --global user.name "Your Name"`

### Problem: Deployment fails
- **Solution:** Check build command is `npm run build` and output directory is `dist`

---

## ✅ You're Ready!

Once you complete all steps, your project is ready for Karmagape submission!

Good luck! 🚀

