
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

// Mock get-starknet functions
const mockConnect = async () => {
  return new Promise<{ address: string }>((resolve) => {
    setTimeout(() => {
      resolve({ address: '0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004854' });
    }, 500);
  });
};

const mockDisconnect = async () => {
  return Promise.resolve();
};

interface WalletState {
  isConnected: boolean;
  address: string | null;
  btcBalance: number | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
  fetchBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletState | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [btcBalance, setBtcBalance] = useState<number | null>(null);

  const connectWallet = useCallback(async () => {
    try {
      const connection = await mockConnect();
      if (connection) {
        setAddress(connection.address);
        setIsConnected(true);
        await fetchBalance();
      }
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  }, []);

  const disconnectWallet = useCallback(async () => {
    try {
      await mockDisconnect();
      setIsConnected(false);
      setAddress(null);
      setBtcBalance(null);
    } catch (error) {
      console.error("Failed to disconnect wallet:", error);
    }
  }, []);

  const fetchBalance = async () => {
    // This is a mock API call
    try {
      const response = await fetch('/api/wallet'); // this will be handled by the mock server
      if (response.ok) {
        const data = await response.json();
        setBtcBalance(data.balance);
      } else {
         // Fallback for when API doesn't exist in dev env.
        setBtcBalance(1.245);
      }
    } catch (e) {
      console.warn("Using mock balance as API call failed.");
      setBtcBalance(1.245);
    }
  };

  return (
    <WalletContext.Provider value={{ isConnected, address, btcBalance, connectWallet, disconnectWallet, fetchBalance }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
