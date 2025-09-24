# Assignment 3
Name: Barot Pranav
Student ID: 16373096

This project implements an ERC-20 token called CampusCredit using Hardhat and ethers.js. 
It includes minting, transferring, and role-based permissions functionality.  

<img width="940" height="559" alt="image" src="https://github.com/user-attachments/assets/ffd1e48a-56e5-4471-884e-7b8f6ac416bd" />
this is npx hardhat node output

this is the output of the compilation: npx hardhat compile and also deployment 
<img width="940" height="562" alt="image" src="https://github.com/user-attachments/assets/0fd306bd-d441-451a-865f-04c0620a3fb6" />

this is the output of the interact.js
<img width="940" height="544" alt="image" src="https://github.com/user-attachments/assets/97900d3c-59a7-46d8-acd2-df256fedc325" />
<img width="940" height="582" alt="image" src="https://github.com/user-attachments/assets/35e3af6c-652a-4369-84b9-a454d718cf1f" />

This version will:
1.	Mint 1000 CC to your own wallet.
2.	Transfer 250 CC to the specified recipient.
3.	Print total supply, sender balance, and recipient balance.
4.	Stop if the contract is paused or if the wallet is not an admin.

<img width="940" height="567" alt="image" src="https://github.com/user-attachments/assets/5170cf2c-c079-4e7e-bf52-5996146fb0d5" />

This project implements a CampusCredit (CAMP) ERC-20 token using Hardhat and ethers.js. The token supports minting, transferring, and role-based access control. The admin wallet can mint new tokens and transfer them to other addresses. This assignment demonstrates the creation, deployment, and interaction with a custom ERC-20 token on a local blockchain network.


.env example:
# RPC URL for the blockchain network
DIDLAB_RPC_URL=https://your-rpc-url

# Chain ID of the network
CHAIN_ID=your-chain-id

# Private key of your wallet 

PRIVATE_KEY=your-private-key

 Token details
TOKEN_NAME=CampusCredit

TOKEN_SYMBOL=CAMP

TOKEN_CAP=2000000

TOKEN_INITIAL=1000000

TOKEN_ADDRESS=your-deployed-token-address



