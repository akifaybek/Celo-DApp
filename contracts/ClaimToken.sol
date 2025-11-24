// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ClaimToken
 * @dev ERC20 token that can be claimed by users
 */
contract ClaimToken is ERC20, Ownable {
    uint256 public constant CLAIM_AMOUNT = 10 * 10**18; // 10 tokens with 18 decimals
    mapping(address => bool) public hasClaimed;
    
    event TokensClaimed(address indexed user, uint256 amount);

    constructor() ERC20("Claim Token", "CLAIM") Ownable(msg.sender) {
        // Token is minted on-demand when users claim
    }

    /**
     * @dev Claim tokens - can only be called once per address
     */
    function claim() external {
        require(!hasClaimed[msg.sender], "You have already claimed your tokens!");
        
        hasClaimed[msg.sender] = true;
        _mint(msg.sender, CLAIM_AMOUNT);
        
        emit TokensClaimed(msg.sender, CLAIM_AMOUNT);
    }

    /**
     * @dev Check if an address has claimed
     */
    function checkClaimStatus(address user) external view returns (bool) {
        return hasClaimed[user];
    }

    /**
     * @dev Get claim amount
     */
    function getClaimAmount() external pure returns (uint256) {
        return CLAIM_AMOUNT;
    }
}

