require("@nomiclabs/hardhat-ethers");
require("@nomiclabs/hardhat-waffle");
require("hardhat-gas-reporter");
require("@nomiclabs/hardhat-etherscan");
require("dotenv").config();

/**
 * BNB 체인 환경에서 NFT 마켓플레이스 개발 설정
 * BugsCoin 토큰 주소: 0xa4B68D48D7bc6f04420e8077E6F74bdeF809dEa3
 */
module.exports = {
  solidity: {
    version: "0.8.17",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    hardhat: {
      chainId: 31337
    },
    bnbmainnet: {
      url: "https://bsc-dataseed.binance.org/",
      chainId: 56,
      gasPrice: 5000000000, // 5 Gwei
      accounts: process.env.PRIVATE_KEY ? [`${process.env.PRIVATE_KEY}`] : []
    }
  },
  etherscan: {
    // BSCScan API 키 (https://bscscan.com/myapikey에서 가입 후 발급 가능)
    apiKey: process.env.BSCSCAN_API_KEY || "YOUR_BSCSCAN_API_KEY"
  },
  mocha: {
    timeout: 100000 // 10초
  }
};
