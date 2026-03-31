const hre = require("hardhat");

async function main() {
    const StackUp = await hre.ethers.getContractFactory("StackUp");
    const stackUp = await StackUp.deploy();

    await stackUp.waitForDeployment();

    const stackUpAddress = await stackUp.getAddress();

    console.log("StackUp deployed to", stackUpAddress);

    const adminAddress = await stackUp.admin();
    console.log("admin address:", adminAddress);

    await stackUp.createQuest("Introduction to Hardhat", 2, 600);
    await stackUp.createQuest("Unit Testing with Hardhat", 4, 500);
    await stackUp.createQuest("Debugging and Deploying with Hardhat", 5, 400);
}

main().then(() => process.exit(0)).catch((error) => {
    console.error(error);
    process.exit(1);
})
