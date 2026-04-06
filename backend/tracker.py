from web3 import Web3
from codecarbon import EmissionsTracker
import torch
import torch.nn as nn
import datetime
import time


w3 = Web3(Web3.HTTPProvider("http://127.0.0.1:8545"))

contract_address = "0x5FbDB2315678afecb367f032d93F642f64180aa3"

abi = [
    {
        "inputs": [
            {"internalType": "string", "name": "_modelId", "type": "string"},
            {"internalType": "uint256", "name": "_emissions", "type": "uint256"}
        ],
        "name": "logEmission",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
]

contract = w3.eth.contract(address=contract_address, abi=abi)
account = w3.eth.accounts[0]
def run_ai_task():
    tracker = EmissionsTracker()
    tracker.start()

    print("Running AI model...")

    model = nn.Sequential(
        nn.Linear(2000, 1024),
        nn.ReLU(),
        nn.Linear(1024, 512),
        nn.ReLU(),
        nn.Linear(512, 10)
    )

    data = torch.randn(2000, 2000)

    start_time = time.time()

    # 🔥 Run for at least 15–20 seconds
    while time.time() - start_time < 20:
        output = model(data)

    emissions = tracker.stop()

    emission_value = int(emissions * 1e9)  # convert to integer

    tx = contract.functions.logEmission(
        "pytorch-model",
        emission_value
    ).transact({"from": account})

    w3.eth.wait_for_transaction_receipt(tx)

    print("✅ Emission logged on blockchain!")

    return {
        "model_id": "pytorch-timed",
        "emissions_kg": emissions,
        "timestamp": str(datetime.datetime.now()),
        "region": "IN"
    }

if __name__ == "__main__":
    result = run_ai_task()
    print(result)