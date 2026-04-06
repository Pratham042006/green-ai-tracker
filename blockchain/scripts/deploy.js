const { ethers } = require("hardhat");

async function main() {
    const EmissionLogger = await ethers.getContractFactory("EmissionLogger");
    const contract = await EmissionLogger.deploy();

    await contract.deployed();

    console.log("Contract deployed to:", contract.address);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});