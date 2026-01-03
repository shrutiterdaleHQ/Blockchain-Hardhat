const fs = require("fs").promises;
const solc = require("solc");

async function main() {
  try {
    const sourceCode = await fs.readFile("SimpleStorage.sol", "utf8");
    const { abi, bytecode } = compile(sourceCode, "SimpleStorage");
    
    const artifact = JSON.stringify({ abi, bytecode }, null, 2);
    await fs.writeFile("SimpleStorage.json", artifact);
    console.log("Compilation successful! Artifact saved to SimpleStorage.json");
  } catch (error) {
    console.error("Error:", error.message);
  }
}

function compile(sourceCode, contractName) {
  const input = {
    language: "Solidity",
    sources: { "main": { content: sourceCode } },
    settings: { outputSelection: { "*": { "*": ["abi", "evm.bytecode"] } } },
  };

  const output = JSON.parse(solc.compile(JSON.stringify(input)));

  // Check for compilation errors
  if (output.errors) {
    output.errors.forEach((err) => console.error(err.formattedMessage));
    if (output.errors.some(err => err.severity === 'error')) {
      throw new Error("Solidity compilation failed.");
    }
  }

  // Access the contract correctly
  const contract = output.contracts["main"][contractName];
  
  if (!contract) {
    throw new Error(`Contract "${contractName}" not found in source.`);
  }

  return {
    abi: contract.abi,
    bytecode: contract.evm.bytecode.object,
  };
}

main().then(() => process.exit(0));