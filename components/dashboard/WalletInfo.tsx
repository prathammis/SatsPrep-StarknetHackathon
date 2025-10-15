
import React from 'react';
import Card from '../Card';

interface WalletInfoProps {
  address: string | null;
  btcBalance: number | null;
}

const WalletInfo: React.FC<WalletInfoProps> = ({ address, btcBalance }) => {
  const formatAddress = (addr: string | null) => {
    if (!addr) return '...';
    return `${addr.substring(0, 10)}...${addr.substring(addr.length - 8)}`;
  };
  
  return (
    <Card>
      <Card.Content>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="text-sm text-gray-400">Connected Wallet</p>
            <p className="text-md font-mono break-all">{formatAddress(address)}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-sm text-gray-400">BTC Balance</p>
            <p className="text-2xl font-bold text-orange-400">
              {btcBalance !== null ? btcBalance.toFixed(4) : 'Loading...'} BTC
            </p>
          </div>
        </div>
      </Card.Content>
    </Card>
  );
};

export default WalletInfo;
