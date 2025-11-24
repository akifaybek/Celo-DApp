import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { celo, celoAlfajores } from 'viem/chains'

export const config = getDefaultConfig({
  appName: 'Celo DApp',
  projectId: '442fbc4fdf0f942c6133106179cf7865',
  chains: [celoAlfajores, celo], // Testnet first, then Mainnet
  ssr: false, // If your dApp uses server-side rendering (SSR)
})

