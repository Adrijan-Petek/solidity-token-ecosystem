import { expect } from 'chai';
import { ethers, upgrades } from 'hardhat';
import { Contract } from 'ethers';

describe('MyToken', function () {
  let token: Contract;
  let deployer: any;
  let addr1: any;

  beforeEach(async function () {
    [deployer, addr1] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory('MyToken');
    token = await upgrades.deployProxy(MyToken, ['MyToken', 'MYT', deployer.address], { initializer: 'initialize' });
    await token.deployed();
  });

  it('has correct name and symbol', async function () {
    expect(await token.name()).to.equal('MyToken');
    expect(await token.symbol()).to.equal('MYT');
  });

  it('minting requires MINTER_ROLE', async function () {
    await expect(token.connect(addr1).mint(addr1.address, 1000)).to.be.reverted;
    // grant role and mint
    const MINTER = await token.MINTER_ROLE();
    await token.grantRole(MINTER, addr1.address);
    await token.connect(addr1).mint(addr1.address, 1000);
    expect(await token.balanceOf(addr1.address)).to.equal(1000);
  });

  it('pausing blocks transfers', async function () {
    const MINTER = await token.MINTER_ROLE();
    const PAUSER = await token.PAUSER_ROLE();
    await token.grantRole(MINTER, deployer.address);
    await token.grantRole(PAUSER, deployer.address);
    await token.mint(deployer.address, 1000);
    await token.pause();
    await expect(token.transfer(addr1.address, 100)).to.be.revertedWith('Token transfer while paused');
  });
});
