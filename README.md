To compile - npx hardhat compile

to run test 
    $npx hardhat test
    this will run all the files inside /test and files with .t.sol extension

Fixture- Way to speed up test suit for bigger projects 
    Please refer - /test/loadFixture.js
    As mentioned in official documentation-
    In complex projects set-up could involve multiple deployments and multiple transactions running test suit again and again would be slow and resource consuming. Doing that in every test means a lot of code duplication.  Executing many transactions at the beginning of each test can make the test suite much slower.
    avoid code duplication and improve the performance of your test suite by using fixtures. A fixture is a setup function that is run only the first time it's invoked. 
    On subsequent invocations, instead of re-running it, Hardhat will reset the state of 
    the network to what it was at the point after the fixture was initially executed. (as explained by Hardhat)
    
    If fixture is not there each it has to deploy the contract again or has to get values again

Deployment on testnet or on network
    /ignition 
    this folder includes modules folder which has in turn contracts that have to be deployed

//npx hardhat test

To run scripts - go to /scripts
$node script1.js


config file

hardhat 2 supports commonJs modules only
hardhat.config file can be edited for setting different:
    1.Compiler versions for solidity
    2.different networks for deploying contracts (sepolia, infura)
    3. Never store API_KEY or Private_Key in environment file directly
        Hardhat has special mechanism by which they can be stored without exposing 
        $npx hardhat vars set <PRIVATE_KEY> key
        $npx hardhat vars set <API_KEY>  key
        use these variables in config file

Verbose Logging
Can be enabled by:
     --verbose flag, or 
     by setting the HARDHAT_VERBOSE environment variable to true.

Memory errors
    If alot of contracts are there- this may be experienced
    Set max memory argument while compiling
    npx hardhat --max-memory 4096 compile

Hardhat Errors summury
    Genral HH1 - HH24
    Network related- HH100- HH119
    Task Definition(parameter)- 200-
