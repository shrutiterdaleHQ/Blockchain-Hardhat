async function main() {
  const SimpleStorageBesu = await ethers.getContractFactory("SimpleStorageBesu");
  const storage = await SimpleStorageBesu.deploy();
  await storage.waitForDeployment();
  console.log("SimpleStorage deployed to:", await storage.getAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
