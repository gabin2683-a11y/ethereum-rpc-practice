require("dotenv").config({ path: "../.env" });
const { ethers } = require("ethers");

async function main() {
  console.log("=== ethers.js 방식 ===");
  const provider = new ethers.JsonRpcProvider(
    `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`
  );
  const blockNumber = await provider.getBlockNumber();
  console.log(`최신 블록 번호: ${blockNumber}`);
  const block = await provider.getBlock(blockNumber);
  console.log(`트랜잭션 수: ${block.transactions.length}`);
}

main().catch(console.error);
