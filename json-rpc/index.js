require("dotenv").config({ path: "../.env" });

async function rpcCall(method, params = []) {
  const response = await fetch(`https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", method, params, id: 1 }),
  });
  const data = await response.json();
  return data.result;
}

async function main() {
  console.log("=== JSON-RPC 방식 ===");
  const blockHex = await rpcCall("eth_blockNumber");
  const blockNumber = parseInt(blockHex, 16);
  console.log(`최신 블록 번호: ${blockNumber}`);
  const block = await rpcCall("eth_getBlockByNumber", [blockHex, false]);
  console.log(`트랜잭션 수: ${block.transactions.length}`);
}

main().catch(console.error);
