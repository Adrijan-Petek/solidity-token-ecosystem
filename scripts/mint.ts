import { ethers } from 'hardhat';

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = process.env.TOKEN || '';
  if (!tokenAddress) throw new Error('Set TOKEN env var to token address');
  const MyToken = await ethers.getContractFactory('MyToken');
  const token = MyToken.attach(tokenAddress);
  const to = process.env.TO || signer.address;
  const amount = process.env.AMOUNT || '1000000000000000000';
  const tx = await token.connect(signer).mint(to, amount);
  console.log('Mint tx:', tx.hash);
}

main().catch((err) => { console.error(err); process.exitCode = 1; });
