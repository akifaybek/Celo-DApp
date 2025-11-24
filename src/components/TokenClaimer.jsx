import { useState, useEffect } from 'react'
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { formatEther, parseEther } from 'viem'
import './TokenClaimer.css'

// Contract address - will be set after deployment
// For now, use a placeholder - user needs to deploy and update this
const CLAIM_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000' // Update after deployment

const CLAIM_TOKEN_ABI = [
  {
    inputs: [],
    name: 'claim',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'address', name: 'user', type: 'address' }],
    name: 'checkClaimStatus',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getClaimAmount',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'address', name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'symbol',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
]

function TokenClaimer() {
  const { address, isConnected } = useAccount()
  const [hasClaimed, setHasClaimed] = useState(false)
  const [claimAmount, setClaimAmount] = useState('10')

  // Check if user has already claimed
  const { data: claimStatus } = useReadContract({
    address: CLAIM_TOKEN_ADDRESS,
    abi: CLAIM_TOKEN_ABI,
    functionName: 'checkClaimStatus',
    args: address ? [address] : undefined,
    enabled: isConnected && address && CLAIM_TOKEN_ADDRESS !== '0x0000000000000000000000000000000000000000',
  })

  // Get token balance
  const { data: tokenBalance } = useReadContract({
    address: CLAIM_TOKEN_ADDRESS,
    abi: CLAIM_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    enabled: isConnected && address && CLAIM_TOKEN_ADDRESS !== '0x0000000000000000000000000000000000000000',
    query: {
      refetchInterval: 5000, // Refetch every 5 seconds
    },
  })

  // Get claim amount
  const { data: claimAmountWei } = useReadContract({
    address: CLAIM_TOKEN_ADDRESS,
    abi: CLAIM_TOKEN_ABI,
    functionName: 'getClaimAmount',
    enabled: CLAIM_TOKEN_ADDRESS !== '0x0000000000000000000000000000000000000000',
  })

  // Get token symbol
  const { data: tokenSymbol } = useReadContract({
    address: CLAIM_TOKEN_ADDRESS,
    abi: CLAIM_TOKEN_ABI,
    functionName: 'symbol',
    enabled: CLAIM_TOKEN_ADDRESS !== '0x0000000000000000000000000000000000000000',
  })

  // Write contract for claiming
  const { writeContract, data: hash, isPending } = useWriteContract()

  // Wait for transaction
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  useEffect(() => {
    if (claimStatus !== undefined) {
      setHasClaimed(claimStatus)
    }
  }, [claimStatus])

  useEffect(() => {
    if (claimAmountWei) {
      const formatted = formatEther(claimAmountWei)
      setClaimAmount(formatted)
    }
  }, [claimAmountWei])

  const handleClaim = async () => {
    if (!isConnected || !address) {
      alert('Please connect your wallet first')
      return
    }

    if (hasClaimed) {
      alert('You have already claimed your tokens!')
      return
    }

    try {
      writeContract({
        address: CLAIM_TOKEN_ADDRESS,
        abi: CLAIM_TOKEN_ABI,
        functionName: 'claim',
      })
    } catch (error) {
      console.error('Error claiming tokens:', error)
      alert('Error claiming tokens. Please try again.')
    }
  }

  if (CLAIM_TOKEN_ADDRESS === '0x0000000000000000000000000000000000000000') {
    return (
      <div className="token-claimer-card">
        <h3>Token Claimer</h3>
        <p className="warning">
          ⚠️ Contract not deployed yet. Please deploy the contract first and update the address in TokenClaimer.jsx
        </p>
      </div>
    )
  }

  if (!isConnected) {
    return (
      <div className="token-claimer-card">
        <h3>Token Claimer</h3>
        <p>Please connect your wallet to claim tokens</p>
      </div>
    )
  }

  return (
    <div className="token-claimer-card">
      <h3>Celo Token Claimer</h3>
      <p className="description">Connect your wallet and claim your free tokens on the Celo Alfajores testnet.</p>
      
      <div className="claimer-section">
        <div className="claimer-header">
          <h4>Token Claimer</h4>
          <p className="subtitle">Claim your free tokens once per wallet</p>
        </div>

        <div className="wallet-address">
          <span className="label">Wallet:</span>
          <span className="value">{address}</span>
        </div>

        <div className="token-balance">
          <span className="label">Your Token Balance:</span>
          <span className="value">
            {tokenBalance ? parseFloat(formatEther(tokenBalance)).toFixed(2) : '0.00'} {tokenSymbol || 'CLAIM'}
          </span>
        </div>

        <div className="claim-amount">
          <label>Claim Amount</label>
          <input type="text" value={claimAmount} readOnly />
          <p className="hint">Fixed amount per claim</p>
        </div>

        {hasClaimed ? (
          <div className="already-claimed">
            <span className="checkmark">✓</span>
            <p>You have already claimed your tokens!</p>
          </div>
        ) : (
          <button
            className="claim-btn"
            onClick={handleClaim}
            disabled={isPending || isConfirming || hasClaimed}
          >
            {isPending || isConfirming
              ? 'Processing...'
              : isConfirmed
              ? 'Claimed!'
              : `Claim ${claimAmount} Tokens`}
          </button>
        )}

        {isConfirmed && (
          <div className="success-message">
            <p>✅ Tokens claimed successfully!</p>
            <p>Transaction: {hash}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TokenClaimer

