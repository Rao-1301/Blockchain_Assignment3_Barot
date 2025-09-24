import dotenv from "dotenv";

dotenv.config();

const config = {
  solidity: "0.8.24",
  networks: {
    hardhat: {
      type: "edr-simulated",
    },
    didlab: {
      type: "http",
      url: process.env.DIDLAB_RPC_URL,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};

export default config;
