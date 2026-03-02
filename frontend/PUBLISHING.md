# Publishing to Internet Computer Mainnet

This guide walks you through deploying your "Our Journey" anniversary app to the Internet Computer (IC) mainnet, making it publicly accessible via a permanent URL.

## Prerequisites

1. **Install dfx** (the IC SDK):
   ```bash
   sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
   ```

2. **Verify installation**:
   ```bash
   dfx --version
   ```

## Step 1: Set Up Your Identity

Your identity controls your canisters and requires ICP tokens for deployment.

1. **Create or use an existing identity**:
   ```bash
   dfx identity new production
   dfx identity use production
   ```

2. **Get your principal** (your unique IC identifier):
   ```bash
   dfx identity get-principal
   ```

3. **Fund your identity**:
   - You need ICP tokens to pay for canister creation and cycles (compute resources).
   - Transfer ICP to your principal address via an exchange or wallet.
   - Convert ICP to cycles:
     ```bash
     dfx ledger account-id
     dfx cycles convert <amount> --network ic
     ```

## Step 2: Build Your Application

Build the frontend and backend for production:

