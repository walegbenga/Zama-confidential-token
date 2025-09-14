// hardhat.config.mjs
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import * as dotenv from "dotenv";
dotenv.config();

const {
  SEPOLIA_RPC_URL,
  PRIVATE_KEY,
  FHEVM_RPC_URL,
  FHEVM_PRIVATE_KEY,
  FHEVM_CHAIN_ID
} = process.env;

export default {
  plugins: [hardhatEthers],
  solidity: {
    compilers: [
      { version: "0.8.27", settings: { optimizer: { enabled: true, runs: 200 } } },
      { version: "0.8.26", settings: { optimizer: { enabled: true, runs: 200 } } },
      { version: "0.8.24", settings: { optimizer: { enabled: true, runs: 200 } } },
      { version: "0.8.20", settings: { optimizer: { enabled: true, runs: 200 } } }
    ]
  },
  networks: {
    sepolia: {
      type: "http",
      url: SEPOLIA_RPC_URL || "",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 11155111
    },
    fhevm: {
      type: "http",
      url: FHEVM_RPC_URL || "",
      accounts: (FHEVM_PRIVATE_KEY || PRIVATE_KEY) ? [FHEVM_PRIVATE_KEY || PRIVATE_KEY] : [],
      chainId: FHEVM_CHAIN_ID ? Number(FHEVM_CHAIN_ID) : undefined
    }
  }
};
