import { useEffect, useState } from 'react'
import './App.css'
import contract from "./contracts/StackUp.json";
import { ethers } from 'ethers';


const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = contract.abi;

function App() {

  const [currentAccount, setCurrentAccount] = useState<string | null>(null);
  const [adminAddress, setAdminAddress] = useState<string | null>(null);
  const [allQuestsInfo, setAllQuestsInfo] = useState<any[] | null>(null);
  const [userQuestStatuses, setUserQuestStatuses] = useState<any[] | null>(null);
  const [questId, setQuestId] = useState<string>(null);

  const connectWalletHandler = async () => {
    if (typeof window !== "undefined" && typeof window.ethereum !== "undefined") {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setCurrentAccount(accounts[0]);
        console.log("found an account:", accounts[0]);
      } catch (err) {
        console.log(err);
      }
    } else {
      console.log("Please install metamask");
    }
  }
     
  const getAdminAddr = async () => {

    try {
      if (typeof window === "undefined" || typeof window.ethereum === "undefined") {
        console.log("Please install MetaMask");
        return;
      }
      const provider = new ethers.BrowserProvider(window.ethereum);
      const stackupContract = new ethers.Contract(contractAddr, abi, provider);

      const adminAddr = await stackupContract.admin();
      setAdminAddress(adminAddr);
      console.log("Admin address:", adminAddr);
    } catch (err) {
      console.log("Getting admin address:", err);
      console.log(err);
    }
  }

  // fetch all quest
  const getQuestsInfo = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const stackupContract = new ethers.Contract(contractAddr, abi, provider);

      const nextQuestId = await stackupContract.nextQuestId();
      let allQuestsInfo = [];
      let thisQuest;

      for (let i = 0; i < nextQuestId; i++) {
        thisQuest = await stackupContract.quests(i);
        allQuestsInfo.push(thisQuest);
      }
      setAllQuestsInfo(allQuestsInfo);
      console.log(allQuestsInfo);
      

    } catch (error) {
      console.log("getQuestsInfo error...");
      console.log(error);
    }
  }

  const getUserQuestStatuses = async () => {
  try {
   if (currentAccount) {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const stackupContract = new ethers.Contract(contractAddr, abi, provider);

    const nextQuestId = await stackupContract.nextQuestId();
    const questStatusMapping = {
     0: "Not Joined",
     1: "Joined",
     2: "Submitted",
    };
    let userQuestStatuses = [];
    let thisQuest;

    for (let i = 0; i < nextQuestId; i++) {
     let thisQuestStatus = [];
     thisQuest = await stackupContract.quests(i);

     let thisQuestTitle = thisQuest[2];
     let thisQuestId = thisQuest[0];

     thisQuestStatus.push(thisQuestTitle);
     const questStatusId = await stackupContract.playerQuestStatuses(currentAccount, thisQuestId);
     thisQuestStatus.push(questStatusMapping[Number(questStatusId)]);

     userQuestStatuses.push(thisQuestStatus);
    }
    setUserQuestStatuses(userQuestStatuses);
    console.log(userQuestStatuses);
    
   }
  } catch (err) {
   console.log("getUserQuestStatuses error...");
   console.log(err);
  }
 };

  const joinQuestHandler = async () => {
    try {
      if (!questId) {
        alert("Please enter a quest ID");
      } else {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const stackupContract = new ethers.Contract(contractAddr, abi, signer);
        console.log("apple");
        

        const tx = await stackupContract.joinQuest(questId);
        await tx.wait();
        alert("Joined quest successfully!");
      }
    } catch (error) {
      console.log("joinQuestHandler error...", error);
    }
  }

  const submitQuestHandler = async () => {
     try {
      if (!questId) {
        alert("Please enter a quest ID");
      } else {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const stackupContract = new ethers.Contract(contractAddr, abi, signer);
        console.log("apple");
        

        const tx = await stackupContract.submitQuest(questId);
        await tx.wait();
        alert("Joined quest successfully!");
      }
    } catch (error) {
      console.log("joinQuestHandler error...", error);
    }
  }

   useEffect(() => { 
    getAdminAddr(); 
    getQuestsInfo();
    getUserQuestStatuses();
  }, []);

   useEffect(() => { 
    if (currentAccount) {
    getUserQuestStatuses();
    }
  }, [currentAccount]);


  return (
    <main className='flex flex-col items-center justify-between p-24 bg-[#F7EDE2] text-[#36395A]'>
      <h1>Build your first Dapp</h1>
      <h4>By: Olola Jaco</h4>
      {currentAccount ?
        <h4>Wallet connected: {currentAccount} </h4> : <button onClick={connectWalletHandler}>Connect Wallet</button>}
      <h4>Admin address: {adminAddress}</h4>

      <h2>
        <u>All Quests:</u>
      </h2>

      <div>
        {allQuestsInfo && allQuestsInfo.map((quest: any) => {
          return (
            <div key={quest[0]}>
              <h4>{quest[2]}</h4>
              <ul>
                <li>questId: {quest[0].toString()}</li>
                <li>number of players: {quest[1].toString()}</li>
                <li>reward: {quest[3].toString()}</li>
                <li>number of rewards available: {quest[4].toString()}</li>
              </ul>
            </div>
          );
        })}
      </div>

      <h2>
        <u>Your Quest Statuses:</u>
      </h2>
      <div>
        <ul>
          {userQuestStatuses && userQuestStatuses.map((quest, index) => {
            return (
              <li key={index}> {quest[0]} - {quest[1]}</li>
            );
          })}
        </ul>
      </div>



      <h2>
        <u>Actions:</u>
      </h2>

      <div>
        <input type="text" placeholder='Enter quest ID to join' value={questId} onChange={(e) => setQuestId(e.target.value)} />
        <button onClick={joinQuestHandler}>Join Quest</button>
        <button onClick={submitQuestHandler}>Submit Quest</button>
      </div>

    </main>
  )
}

export default App
