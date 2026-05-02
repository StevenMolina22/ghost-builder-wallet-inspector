#!/usr/bin/env node
import { isValidAddress, shortenAddress, formatBalance, weiToEth } from "./wallet.js";

const SAMPLE_WALLETS = [
  { address: "0x912Dc8D429B032B57f243620f3C8b876503A8b31", balanceWei: 20_000_000_000_000n },
  { address: "0x22735B9841F762e591A0d846faEDE3c8B39003dD", balanceWei: 223_178_650_000_000n },
  { address: "0xd949Bcd6974318743201b7Ad570F8654bDE0A737", balanceWei: 1_000_000_000_000_000_000n },
];

function printWalletTable(wallets: typeof SAMPLE_WALLETS): void {
  console.log("=== Ghost Builder — Wallet Inspector ===\n");
  console.log("Address".padEnd(20) + "Balance".padEnd(20) + "Wei");
  console.log("-".repeat(60));

  for (const w of wallets) {
    const valid = isValidAddress(w.address);
    if (!valid) {
      console.log(`[INVALID] ${w.address}`);
      continue;
    }
    const short = shortenAddress(w.address);
    const formatted = formatBalance(w.balanceWei);
    const eth = weiToEth(w.balanceWei);
    console.log(`${short.padEnd(20)}${formatted.padEnd(20)}${w.balanceWei.toString()}`);
  }

  const total = SAMPLE_WALLETS.reduce((sum, w) => sum + w.balanceWei, 0n);
  console.log("-".repeat(60));
  console.log(`${"TOTAL".padEnd(20)}${formatBalance(total).padEnd(20)}${total.toString()}`);
}

printWalletTable(SAMPLE_WALLETS);
