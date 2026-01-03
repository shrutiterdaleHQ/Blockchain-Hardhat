const {expect}= require("chai");
const { ethers } = require("hardhat");

describe("ERC20 Token Contract", function(){
    it( "Owner shall have total supply after contract deployment", async function(){
        const [owner] = await ethers.getSigners();

        //const hardhatToken = await ethers.deployContract("ERC20Token");

        const Token = await ethers.getContractFactory("ERC20Token");
        const hardhatToken = await Token.deploy();


        const ownerBalance = await hardhatToken.balanceOf(owner.address);
        const totalSupply =  await hardhatToken.totalSupply();

        console.log('Owner balance is ',ownerBalance);
        console.log('Total supply is ',totalSupply);

        expect(ownerBalance).to.equal(totalSupply);
    })
})
