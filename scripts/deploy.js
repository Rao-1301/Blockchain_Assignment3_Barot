// scripts/deploy.js

import fs from "fs";
import dotenv from "dotenv";
import { ethers } from "ethers";

dotenv.config();

async function main() {
  // 1️⃣ Connect to RPC
  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

  // 2️⃣ Create wallet with deployer private key
  const deployer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  console.log("Deploying contract with account:", deployer.address);

  // 3️⃣ Load compiled contract artifact
  const artifact = JSON.parse(
    fs.readFileSync("./artifacts/contracts/CampusCreditV2.sol/CampusCreditV2.json", "utf8")
  );

  // 4️⃣ Create contract factory
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, deployer);

  // 5️⃣ Deploy contract
  const contract = await factory.deploy(); // add constructor args if needed
  await contract.waitForDeployment(); // wait until deployed
  console.log("Contract deployed at:", contract.target);

  // 6️⃣ Save deployed address
  fs.writeFileSync(
    "./deployed-address.json",
    JSON.stringify({ address: contract.target }, null, 2)
  );
  console.log("Saved deployed address to deployed-address.json");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
