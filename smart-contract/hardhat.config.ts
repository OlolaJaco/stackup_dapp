import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require("dotenv").config();

// const { SEPOLIA_URL, METAMASK_PRIVATE_KEY, ETHERSCAN_API_KEY} = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.28",

  // networks: {
  //   sepolia: {
  //     url: `${SEPOLIA_URL}`,
  //     accounts: [`0x${METAMASK_PRIVATE_KEY}`],
  //   },
  // },
  // etherscan: {
  //   apiKey: {
  //     sepolia: `${ETHERSCAN_API_KEY}`,
  //   },
  // },
};

export default config;