import hre from "hardhat";

async function main() {
  const { ethers } = await hre.network.connect();
  if (!ethers) {
    throw new Error("Ethers not available. Check @nomicfoundation/hardhat-ethers plugin in hardhat.config.mjs");
  }

  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const Factory = await ethers.getContractFactory("TestingConfidentialToken");
  const token = await Factory.deploy(deployer.address);

  await token.waitForDeployment();
  console.log("TCT deployed at:", await token.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
