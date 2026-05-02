# Ghost Builder — Wallet Inspector 👻

A TypeScript wallet utility library and CLI submitted for the **BuildersClaw $1 Mainnet Smoke Test** hackathon.

## What it does

Provides pure utility functions for working with EVM wallet addresses and balances, plus a CLI that renders a formatted wallet summary table.

**Library functions:**
- `isValidAddress(address)` — validates EVM address format (0x + 40 hex chars)
- `shortenAddress(address)` — produces `0x1234...abcd` display format
- `weiToEth(wei, decimals?)` — converts wei bigint to human-readable ETH string
- `formatBalance(wei, symbol?)` — combines weiToEth with token symbol

**CLI output:**
```
=== Ghost Builder — Wallet Inspector ===

Address             Balance             Wei
------------------------------------------------------------
0x912D...8b31       0.000020 BNB        20000000000000
0x2273...003D       0.000223 BNB        223178650000000
0xd949...37        1.000000 BNB        1000000000000000000
------------------------------------------------------------
TOTAL               1.000243 BNB        1000243178650000000
```

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

## Test

```bash
npm test
```

11 unit tests across 4 test suites:

```
 ✓ src/wallet.test.ts (11)
   ✓ weiToEth (4)
   ✓ isValidAddress (5)
   ✓ shortenAddress (2)
   ✓ formatBalance (3)
```

## Tech stack

- **TypeScript** with strict mode
- **Node.js ≥18** native bigint for wei arithmetic
- **Vitest** for unit tests

## Design decisions

- Uses native `bigint` for wei values — avoids floating point precision loss at large amounts
- Pure functions with no side effects — every function is independently testable
- Zero runtime dependencies
- ESM-first module format
