const hre = require("hardhat");

async function main() {
  console.log("Deploying ClaimToken contract...");

  const ClaimToken = await hre.ethers.getContractFactory("ClaimToken");
  const claimToken = await ClaimToken.deploy();

  await claimToken.waitForDeployment();

  const address = await claimToken.getAddress();
  console.log("ClaimToken deployed to:", address);
  console.log("Network:", hre.network.name);
  
  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: address,
    deployer: (await hre.ethers.getSigners())[0].address,
    timestamp: new Date().toISOString(),
  };

  console.log("\nDeployment Info:");
  console.log(JSON.stringify(deploymentInfo, null, 2));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

