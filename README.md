# boltrpc-ethers-starter

Quickstart for using [ethers.js](https://docs.ethers.org/) with [BoltRPC](https://boltrpc.io) endpoints.
Connects to any of 20+ EVM networks. Reads chain data in a few lines.

## Setup

1. Get a BoltRPC API key: https://trial.boltrpc.io (free 2-week trial with unlimited RPS)
2. Clone this repo:
   ```
   git clone https://github.com/BoltRPC/boltrpc-ethers-starter.git
   cd boltrpc-ethers-starter
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Copy the env template:
   ```
   cp .env.example .env
   ```
5. Add your key to `.env`:
   ```
   BOLTRPC_AUTH=your_api_key_here
   ```
6. Run it:
   ```
   npm start
   ```

## What it does
- Connects to Ethereum mainnet via BoltRPC
- Reads the latest block number
- Reads the balance of any address
- Shows how to swap to other networks (Polygon, Arbitrum, Base, etc.)

## Endpoint format
BoltRPC EVM endpoints follow this pattern:
```
https://eu.endpoints.matrixed.link/rpc/{network}?auth=YOUR_API_KEY
```

Supported networks: ethereum, polygon, arbitrum, base, bnb, optimism, linea, scroll, avalanche, sonic, starknet, zksync, plus more.

## Learn more
- BoltRPC docs: https://boltrpc.io/docs
- Full Ethereum RPC guide: https://boltrpc.io/blog/ethereum-rpc-guide
- ethers.js + Ethereum guide: https://boltrpc.io/blog/how-to-connect-ethereum-ethersjs

## License
MIT
