
import type { Market, TradePayload } from '../types';

const markets: Market[] = [
  { id: 'BTC/USD', name: 'BTC/USD', price: 69420.69, change24h: 2.5 },
  { id: 'ETH/USD', name: 'ETH/USD', price: 3810.42, change24h: 1.8 },
  { id: 'SOL/USD', name: 'SOL/USD', price: 165.77, change24h: -0.5 },
];

export const getMarkets = async (): Promise<Market[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(markets), 300);
  });
};

export const executeTrade = async (payload: TradePayload): Promise<{ success: boolean, message: string }> => {
  console.log('Executing mock trade:', payload);
  return new Promise(resolve => {
    setTimeout(() => resolve({
      success: true,
      message: `Successfully opened ${payload.direction} ${payload.market} position.`
    }), 1000);
  });
};
