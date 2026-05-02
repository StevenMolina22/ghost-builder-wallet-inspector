import { describe, it, expect } from "vitest";
import {
  weiToEth,
  isValidAddress,
  shortenAddress,
  formatBalance,
} from "./wallet.js";

describe("weiToEth", () => {
  it("converts 1 ETH worth of wei correctly", () => {
    expect(weiToEth(1_000_000_000_000_000_000n)).toBe("1.000000");
  });

  it("converts 0 wei to 0.000000", () => {
    expect(weiToEth(0n)).toBe("0.000000");
  });

  it("respects custom decimal places", () => {
    expect(weiToEth(1_000_000_000_000_000_000n, 2)).toBe("1.00");
  });

  it("handles sub-unit amounts", () => {
    const result = parseFloat(weiToEth(500_000_000_000_000n));
    expect(result).toBeCloseTo(0.0005, 5);
  });
});

describe("isValidAddress", () => {
  it("accepts a valid checksummed address", () => {
    expect(isValidAddress("0x912Dc8D429B032B57f243620f3C8b876503A8b31")).toBe(true);
  });

  it("accepts lowercase address", () => {
    expect(isValidAddress("0x912dc8d429b032b57f243620f3c8b876503a8b31")).toBe(true);
  });

  it("rejects address without 0x prefix", () => {
    expect(isValidAddress("912Dc8D429B032B57f243620f3C8b876503A8b31")).toBe(false);
  });

  it("rejects address that is too short", () => {
    expect(isValidAddress("0x912Dc8D429B032B57f")).toBe(false);
  });

  it("rejects empty string", () => {
    expect(isValidAddress("")).toBe(false);
  });
});

describe("shortenAddress", () => {
  it("shortens a valid address to 6+4 format", () => {
    const result = shortenAddress("0x912Dc8D429B032B57f243620f3C8b876503A8b31");
    expect(result).toBe("0x912D...8b31");
  });

  it("returns input unchanged for invalid address", () => {
    expect(shortenAddress("not-an-address")).toBe("not-an-address");
  });
});

describe("formatBalance", () => {
  it("formats with default BNB symbol", () => {
    const result = formatBalance(1_000_000_000_000_000_000n);
    expect(result).toBe("1.000000 BNB");
  });

  it("formats with custom symbol", () => {
    const result = formatBalance(1_000_000_000_000_000_000n, "ETH");
    expect(result).toBe("1.000000 ETH");
  });

  it("formats zero balance", () => {
    expect(formatBalance(0n)).toBe("0.000000 BNB");
  });
});
