/*In complex projects set-up could involve multiple deployments and multiple transactions 
running test suit again and again would be slow and resource consuming. Doing that in every test means a lot of code duplication.
Executing many transactions at the beginning of each test can make the test suite much slower.
 avoid code duplication and improve the performance of your test suite by using fixtures. A fixture is a setup function that is run only the first time it's invoked. 
 On subsequent invocations, instead of re-running it, Hardhat will reset the state of 
 the network to what it was at the point after the fixture was initially executed. (as explained by Hardhat)
 
 If fixture is not there each it has to deploy the contract again or has to get values again
*/

//npx hardhat test

const {loadFixture,} = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const {expect} = require("chai");
const { ethers } = require("hardhat");

describe("Fixture, data can be reused", function(){

    async function deployFixture(){
            const [owner, address1, addr2] = await ethers.getSigners();
            const hardhatToken = await ethers.deployContract("ERC20Token");

            return {hardhatToken, owner, address1, addr2};
    }

    it("initially owner's balance shall match total supply", async function () {
        const {hardhatToken, owner} = await loadFixture(deployFixture);
        const ownerBalance = await hardhatToken.balanceOf(owner.address);
        const totalSupply = await hardhatToken.totalSupply();

        expect(ownerBalance).to.equal(totalSupply);
    });

    it("It should transfer mentioned amount", async function(){

        const {hardhatToken,owner, addr2} = await loadFixture(deployFixture);
        

        await expect(
      hardhatToken.transferFrom(owner.address,addr2.address, 50)
    ).to.changeTokenBalances(hardhatToken, [owner, addr2], [-50, 50]);

    })


})
