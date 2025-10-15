
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { getMarkets, executeTrade as mockExecuteTrade } from '../services/mockApi';
import { executeGaslessTrade } from '../services/paymasterService';
import Header from '../components/Header';
import Card from '../components/Card';
import PriceChart from '../components/dashboard/PriceChart';
import WalletInfo from '../components/dashboard/WalletInfo';
import CollateralCard from '../components/dashboard/CollateralCard';
import TradeForm from '../components/dashboard/TradeForm';
import PositionsTable from '../components/dashboard/PositionsTable';
import AiAssistant from '../components/dashboard/AiAssistant';
import type { Market, Position, TradePayload } from '../types';
import { useToast } from '../context/ToastContext';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { isConnected, address, btcBalance, fetchBalance } = useWallet();
  const { showToast } = useToast();
  const [markets, setMarkets] = useState<Market[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);

  useEffect(() => {
    if (!isConnected) {
      navigate('/');
    } else {
      fetchBalance();
      getMarkets().then(setMarkets);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, navigate]);

  const handleExecuteTrade = async (tradePayload: TradePayload) => {
    setIsExecuting(true);
    try {
      // Simulate paymaster
      await executeGaslessTrade(tradePayload);
      
      // Simulate backend trade execution
      const confirmation = await mockExecuteTrade(tradePayload);
      
      const newPosition: Position = {
        id: `pos-${Date.now()}`,
        market: tradePayload.market,
        size: tradePayload.size,
        leverage: tradePayload.leverage,
        direction: tradePayload.direction,
        entryPrice: markets.find(m => m.id === tradePayload.market)?.price || 0,
        pnl: 0,
      };
      setPositions(prev => [...prev, newPosition]);
      showToast(confirmation.message, 'success');
      showToast("Executed via Starknet AA (Mock)", 'success');

    } catch (error) {
      console.error('Trade execution failed:', error);
      showToast('Trade execution failed.', 'error');
    } finally {
      setIsExecuting(false);
    }
  };
  
  if (!isConnected) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-9 space-y-6">
            <WalletInfo address={address} btcBalance={btcBalance} />
            <Card>
                <Card.Title>Market Overview</Card.Title>
                <Card.Content>
                    <PriceChart />
                </Card.Content>
            </Card>
            <PositionsTable positions={positions} />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <CollateralCard />
            <TradeForm markets={markets} onExecuteTrade={handleExecuteTrade} isExecuting={isExecuting} />
            <AiAssistant />
          </div>

        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
