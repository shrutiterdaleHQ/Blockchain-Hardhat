require("@nomicfoundation/hardhat-toolbox");
/** @type import('hardhat/config').HardhatUserConfig */

const { vars } = require("hardhat/config");



// Add your Sepolia account private key to the configuration variables
// To export your private key from Coinbase Wallet, go to
// Settings > Developer Settings > Show private key
// To export your private key from Metamask, open Metamask and
// go to Account Details > Export Private Key
// Beware: NEVER put real Ether into testing accounts
const SEPOLIA_PRIVATE_KEY = vars.get("SEPOLIA_PRIVATE_KEY");
const INFURA_API_KEY = vars.get("INFURA_API_KEY");
const PRIVATE_KEY_BESU_ACCOUNT_1 = vars.get("PRIVATE_KEY_BESU_ACCOUNT_1");

module.exports = {
  solidity: "0.8.28",
  evmVersion: "london",
  networks: {
    sepolia: {
      url: `https://sepolia.infura.io/v3/${INFURA_API_KEY}`,
      accounts: [SEPOLIA_PRIVATE_KEY],
    },
    besu:{
      url: "http://localhost:8545",//RPC node
      accounts: [PRIVATE_KEY_BESU_ACCOUNT_1,"0x8f2a55949038a9610f50fb23b5883af3b4ecb3c3bb792cbcefbd1542c692be63",
        "0xc87509a1c067bbde78beb793e6fa76530b6382a4c0241e5e4a9ec0a0f44dc0d3",
        "0xae6ae8e5ccbfb04590405997ee2d52d2b330726137b875053c36d94e974d162f"],
      gasPrice:0,
      chainId:1337
    }
  },
};

//for different solidity versions different compilers can be set
      // module.exports = {
      //   solidity: {
      //     compilers: [
      //       {
      //         version: "0.5.5",
      //       },
      //       {
      //         version: "0.6.7",
      //         settings: {},
      //       },
      //     ],
      //   },
      // };




//npx hardhat ignition deploy ./ignition/modules/Token.js --network sepolia
//npx hardhat vars set SEPOLIA_PRIVATE_KEY
//npx hardhat vars set INFURA_API_KEY









