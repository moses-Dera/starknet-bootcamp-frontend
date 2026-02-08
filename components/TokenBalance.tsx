"use client";

import React, { useEffect, useState } from "react";
import { useWallet } from "../context/WalletContext";
import { STRK_SEPOLIA, USDC_SEPOLIA } from "@/lib/coins";

export function TokenBalance() {
  const { isConnected, address } = useWallet();
  const [strkBalance, setStrkBalance] = useState<string | null>(null);
  const [usdcBalance, setUsdcBalance] = useState<string | null>(null);
  const [loadingStrk, setLoadingStrk] = useState(false);
  const [loadingUsdc, setLoadingUsdc] = useState(false);

  useEffect(() => {
    if (!isConnected || !address) {
      setStrkBalance(null);
      setUsdcBalance(null);
      return;
    }

    // Fetch STRK balance (using Starknet React - mock implementation)
    const fetchStrkBalance = async () => {
      setLoadingStrk(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        // TODO: Replace with actual Starknet React hook
        // const { data } = useBalance({ token: STRK_SEPOLIA, address });
        setStrkBalance((Math.random() * 1000).toFixed(2));
      } finally {
        setLoadingStrk(false);
      }
    };

    // Fetch USDC balance (using Starknet.js - mock implementation)
    const fetchUsdcBalance = async () => {
      setLoadingUsdc(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1200));
        // TODO: Replace with actual Starknet.js call
        // const contract = new Contract(erc20Abi, USDC_SEPOLIA, provider);
        // const balance = await contract.balanceOf(address);
        setUsdcBalance((Math.random() * 500).toFixed(2));
      } finally {
        setLoadingUsdc(false);
      }
    };

    fetchStrkBalance();
    fetchUsdcBalance();
  }, [isConnected, address]);

  if (!isConnected) return null;

  return (
    <div className="w-full mt-8 space-y-3">
      <h3 className="text-lg font-semibold text-center">Token Balances</h3>
      <div className="space-y-2">
        <div className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-xl p-4 flex justify-between items-center">
          <span className="font-medium">STRK</span>
          {loadingStrk ? (
            <span className="text-muted-foreground animate-pulse">Loading...</span>
          ) : (
            <span className="font-bold">{strkBalance}</span>
          )}
        </div>
        <div className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-xl p-4 flex justify-between items-center">
          <span className="font-medium">USDC</span>
          {loadingUsdc ? (
            <span className="text-muted-foreground animate-pulse">Loading...</span>
          ) : (
            <span className="font-bold">{usdcBalance}</span>
          )}
        </div>
      </div>
    </div>
  );
}
