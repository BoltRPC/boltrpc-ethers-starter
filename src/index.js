import { ethers } from "ethers";
import "dotenv/config";

const AUTH = process.env.BOLTRPC_AUTH;
if (!AUTH) {
  console.error("Missing BOLTRPC_AUTH in .env. Get a key at https://trial.boltrpc.io");
  process.exit(1);
}

// Switch the slug to use other chains: polygon, arbitrum, base, bnb, optimism, linea, scroll, avalanche, sonic, starknet, zksync.
const NETWORK = "ethereum";
const RPC_URL = `https://eu.endpoints.matrixed.link/rpc/${NETWORK}?auth=${AUTH}`;

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);

  const blockNumber = await provider.getBlockNumber();
  console.log(`Latest ${NETWORK} block:`, blockNumber);

  // Vitalik's address as example
  const address = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
  const balance = await provider.getBalance(address);
  console.log(`Balance of ${address}:`, ethers.formatEther(balance), "ETH");
}

main().catch(console.error);
