export interface WalletInfo {
  address: string;
  balanceWei: bigint;
  balanceEth: string;
}

export function weiToEth(wei: bigint, decimals = 6): string {
  const eth = Number(wei) / 1e18;
  return eth.toFixed(decimals);
}

export function isValidAddress(address: string): boolean {
  return /^0x[0-9a-fA-F]{40}$/.test(address);
}

export function shortenAddress(address: string): string {
  if (!isValidAddress(address)) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatBalance(wei: bigint, symbol = "BNB"): string {
  return `${weiToEth(wei)} ${symbol}`;
}
