import { ethers, upgrades } from 'hardhat';

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log('Deploying with', deployer.address);

  const MyToken = await ethers.getContractFactory('MyToken');
  const multisig = deployer.address; // replace with multisig in production
  const instance = await upgrades.deployProxy(MyToken, ['MyToken', 'MYT', multisig], { initializer: 'initialize' });
  await instance.deployed();
  console.log('MyToken proxy deployed to:', instance.address);
}

main().catch((err) => { console.error(err); process.exitCode = 1; });
