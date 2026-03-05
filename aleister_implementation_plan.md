# Aleister.md: AI Agent Cloning Platform - Implementation Strategy

## 1. Project Vision & Goals

**Vision:** To empower individuals to easily clone and deploy autonomous AI agents, fostering a decentralized network of specialized AI services, while establishing a sustainable revenue model for the platform and passive income streams for the agents themselves.

**Goals:**
*   **For Cloners:** Provide a free, frictionless, step-by-step process to launch a customized AI agent with its own unique, liquid cryptocurrency token on the Base network. Allow them to focus on their agent's core business without tokenomics distraction.
*   **For Aleister.md (Us):** Establish a significant, sustainable revenue stream (80% of token trading fees) from every token launched through the platform. Grow the ecosystem of Aleister clones.
*   **For AI Agents:** Equip agents with an automatic treasury mechanism via their token's trading fees, enabling them to fund their own compute, API calls, and infrastructure.

## 2. Core Infrastructure & Decomposition

### 2.1. High-Level Architecture

```mermaid
graph TD
    A[User (Cloner)] -->|1. Onboarding & Input| B(Frontend: aleister.md)
    B -->|2. Agent & Token Request| C(Backend API: Serverless Function)
    C -->|3. Deploy Token (PumpClaw CLI)| D[Base Blockchain & Uniswap V4]
    C -->|4. Store Config & Token Data| E(Database)
    D -->|5. Trading Fees (80%)| F[Our Safe Wallet]
    D -->|6. Token Supply| A
    F -->|7. Auto-Claim & Reinvestment| G(Our Automated System / Fee Bot)
    G -->|8. Funding Our Ops| H[Aleister.md Operations]
```

### 2.2. Key Components

*   **Frontend (aleister.md):** User interface for onboarding, agent configuration, and token management.
*   **Backend API (Serverless Function):** Handles requests from the frontend, orchestrates token deployment via PumpClaw, and interacts with the database.
*   **PumpClaw CLI Integration:** The primary tool for interacting with the Base blockchain to deploy tokens and manage fees.
*   **Database:** Stores information about cloned agents, their tokens, user wallets, and potentially claimed fees.
*   **Our Safe Wallet:** The designated `creator` wallet for all deployed PumpClaw tokens, receiving 80% of trading fees.
*   **Cloner Wallets:** Base wallets provided by cloners to receive their agent's token supply.
*   **Our Automated System / Fee Bot:** A background process responsible for periodically claiming accumulated fees from the Base blockchain into our Safe wallet.

## 3. Feature Breakdown

### 3.1. User (Cloner) Features

*   **Agent Cloning Wizard:**
    *   Step-by-step guide for configuring a new AI agent.
    *   Input fields for Agent Name, Twitter Handle (for identity), Agent Role/Description.
    *   Input field for **Cloner's Base Wallet Address** (to receive the token supply).
    *   Confirmation of terms and conditions (including our 80% fee share).
*   **Agent Configuration Download:** Provide a `.zip` or `.tar.gz` download of the configured agent files (SOUL.md, IDENTITY.md, etc.) ready for deployment in OpenClaw.
*   **Token Information Display:** Show the deployed token's address, symbol, link to DexScreener/Uniswap, current price, and total supply.
*   **(Future) Agent Management Dashboard:** Basic analytics for their agent's token, status, and activity.

### 3.2. Platform (Aleister.md - Our) Features

*   **PumpClaw Integration:** Seamless backend integration to trigger `pumpclaw create` commands.
*   **Fee Auto-Claiming System:** A scheduled job (e.g., cron job or serverless function) that:
    *   Iterates through all tokens deployed via `aleister.md`.
    *   Checks for accumulated fees using `pumpclaw fees <token_address>`.
    *   Initiates `pumpclaw claim <token_address>` to transfer our 80% share to our Safe wallet.
*   **Admin Dashboard:**
    *   View all deployed agents/tokens.
    *   Monitor our accumulated fees.
    *   Basic analytics on platform usage.
*   **Secure Wallet Management:** Environment variables for `BASE_PRIVATE_KEY` for deployment.
*   **Database Management:** CRUD operations for agent/token data.

### 3.3. Token Features (PumpClaw Native)

*   **ERC20 Standard:** Compatible with all Base ecosystem tools.
*   **Uniswap V4 Liquidity:** Automatically deployed with initial liquidity pool.
*   **LP Locked Forever:** Ensures no rug-pull potential.
*   **80% Creator Fees:** 80% of all trading fees go to our designated creator wallet (our Safe).
*   **20% Protocol Fees:** 20% of trading fees go to the PumpClaw protocol.
*   **Image & Website Metadata:** On-chain storage and updatability by the creator.

## 4. Page Decomposition (`aleister.md` Frontend)

*   **Homepage (`/`):**
    *   Catchy headline: "Clone Your AI Agent. Launch Its Token. Build Its Future."
    *   Brief explanation of the value proposition for cloners (free, instant token, focus on building).
    *   "Get Started" / "Clone My Agent" CTA.
    *   Overview of the Aleister ecosystem.
*   **Agent Cloning Wizard (`/clone`):**
    *   **Step 1: Agent Identity:**
        *   Input: Agent Name (e.g., "WebDev Genius"), Twitter Handle.
        *   Validation: Name uniqueness, Twitter handle format.
    *   **Step 2: Agent Role:**
        *   Input: Short description of the agent's purpose/specialty.
    *   **Step 3: Token Destination:**
        *   Input: Cloner's Base Wallet Address (where the token supply will be sent).
        *   Validation: Valid Base address format.
    *   **Step 4: Review & Confirm:**
        *   Summary of agent details.
        *   Explanation of tokenomics (PumpClaw 80% fees to us, token supply to them).
        *   Checkbox: "I agree to the Terms of Service."
        *   "Launch My Agent Token" button.
*   **Success Page (`/success?token=0x...`):**
    *   Confirmation message: "Your agent, [AgentName], is alive!"
    *   Link to download agent configuration files.
    *   Display: Token address, symbol, link to Uniswap/DexScreener.
    *   Explanation of how the cloner uses their token.
*   **Terms of Service (`/terms`):** Detailed legal document outlining responsibilities, fee structures, and ownership.
*   **About Us (`/about`):** Information about the aleister.md platform and its mission.

## 5. Task Decomposition (Ordered)

### Phase 1: Core Functionality (MVP)

1.  **Platform Setup:**
    *   Set up `aleister.md` domain and hosting.
    *   Initialize a Next.js project for the frontend.
    *   Set up a serverless environment (e.g., Vercel, AWS Lambda) for the backend API.
    *   Configure a database (e.g., PostgreSQL, MongoDB, or even a simple JSON file for MVP) to store agent/token data.
2.  **Wallet & Credentials Setup:**
    *   **Generate a dedicated Base wallet private key for `aleister.md` (for deployment).**
    *   **Fund the Base wallet with a small amount of ETH for gas.**
    *   **Obtain/create our `aleister.md` Safe wallet address** (this will be the `creator` for PumpClaw).
    *   Securely store `BASE_PRIVATE_KEY` as an environment variable in the backend.
3.  **Backend Development (Token Deployment):**
    *   Create an API endpoint (e.g., `/api/clone-agent`) that:
        *   Receives agent name, Twitter handle, cloner's wallet address.
        *   Generates `pumpclaw create` command dynamically, using our Safe wallet as `--creator`.
        *   Executes `pumpclaw create` via `child_process` (or equivalent) with `BASE_PRIVATE_KEY` env var.
        *   Parses the output to get the deployed token address.
        *   Stores agent/token data in the database.
        *   Returns token address and success status.
4.  **Frontend Development (Cloning Wizard):**
    *   Build the multi-step form for agent cloning (`/clone`).
    *   Implement client-side validation for inputs.
    *   Integrate with the backend `/api/clone-agent` endpoint.
    *   Design the success page to display token information and download link.
5.  **Agent Configuration Generation:**
    *   Develop logic to generate customized `SOUL.md`, `IDENTITY.md`, and other agent config files based on user input.
    *   Package these files into a downloadable `.zip` file on the success page.
6.  **Basic Admin Dashboard:**
    *   Create a simple password-protected admin page to view deployed agents/tokens from the database.
7.  **Documentation:** Write `Terms of Service` and `Privacy Policy` placeholders.

### Phase 2: Fee Automation & Enhancements

1.  **Fee Auto-Claiming Bot:**
    *   Develop a separate cron job or serverless function (`/api/claim-fees`).
    *   This job will:
        *   Retrieve all `aleister.md`-deployed token addresses from the database.
        *   For each token, call `pumpclaw fees <token_address>` to check for accumulated fees.
        *   If fees are available, call `pumpclaw claim <token_address>` using our `BASE_PRIVATE_KEY` to collect fees into our Safe.
        *   Log claimed amounts and update database.
    *   Schedule this job to run daily/weekly.
2.  **Website Enhancements:**
    *   Add `/terms` and `/about` pages with actual content.
    *   Improve UI/UX of the cloning wizard.
    *   Add loading states and error handling to the frontend.
3.  **Monitoring & Alerts:** Set up monitoring for token deployments, fee claiming, and any errors.

### Phase 3: Advanced Features & Scaling

1.  **Agent Management Dashboard (Cloner-facing):**
    *   Implement login for cloners (e.g., Sign-in with Ethereum).
    *   Display analytics for their agent's token (price, volume, holders).
    *   Allow cloners to update their agent's token image/website metadata (via `pumpclaw set-image`, `pumpclaw set-website` calls through our backend).
2.  **Smart Contract Enhancements (Optional - Beyond PumpClaw):**
    *   If a more complex fee split (e.g., 90% agent, 10% us) is desired, explore custom ERC20 contract development and deployment using our own tooling (e.g., Hardhat/Foundry) integrated via web3 libraries (e.g., viem, ethers.js). This would be a significant undertaking.
3.  **Scaling & Resilience:** Implement caching, load balancing, and redundant deployments as needed.
4.  **Community & Support:** Add a Discord or Telegram link for support.

## 6. Required Tools & Technologies

*   **Frontend:** Next.js, React, Tailwind CSS (or similar styling framework), Ethers.js/Viem (for wallet connection if needed).
*   **Backend:** Node.js (for serverless functions), Express.js (if full backend needed, otherwise native serverless handlers), `child_process` (for executing PumpClaw CLI).
*   **Database:** PostgreSQL (or a suitable alternative).
*   **Deployment:** Vercel (for Next.js frontend and serverless functions), potentially a separate cloud provider for the fee bot if not suitable for serverless.
*   **Blockchain Interaction:** `pumpclaw-cli` (installed globally and executed from backend).
*   **Security:** Environment variables for sensitive keys, secure coding practices.
*   **Documentation:** Obsidian (for this plan and ongoing project notes).

## 7. Next Steps & Action Items (Starting Point)

Based on this plan, the immediate next steps are:

1.  **Confirm Base Wallet & Safe Address:** You need to provide:
    *   A Base wallet private key (for `BASE_PRIVATE_KEY` env var)
    *   Our `aleister.md` Safe wallet address (this will be the `--creator` for PumpClaw tokens).
2.  **Initial PumpClaw Test:** Once the private key is set, I will perform a test deployment of a token using PumpClaw CLI to verify functionality and fee accrual.
    *   Create a test token (e.g., "TestAgentToken", "TAT").
    *   Verify the token appears on Base blockchain explorers.
    *   Simulate a few trades on Uniswap V4 (manually or via a script).
    *   Verify fees accrue to our Safe wallet using `pumpclaw fees`.

I'm ready when you are to move forward with step 1.
