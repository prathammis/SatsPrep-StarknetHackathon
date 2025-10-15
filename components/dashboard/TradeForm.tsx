
import React, { useState } from 'react';
import Card from '../Card';
import type { Market, TradePayload } from '../../types';

interface TradeFormProps {
  markets: Market[];
  onExecuteTrade: (payload: TradePayload) => Promise<void>;
  isExecuting: boolean;
}

const TradeForm: React.FC<TradeFormProps> = ({ markets, onExecuteTrade, isExecuting }) => {
  const [market, setMarket] = useState(markets.length > 0 ? markets[0].id : '');
  const [size, setSize] = useState('');
  const [leverage, setLeverage] = useState(10);
  const [direction, setDirection] = useState<'Long' | 'Short'>('Long');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!market || !size || isExecuting) return;

    onExecuteTrade({
      market,
      size: parseFloat(size),
      leverage,
      direction,
    });
  };

  return (
    <Card>
      <Card.Title>New Trade</Card.Title>
      <Card.Content>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="market" className="block text-sm font-medium text-gray-400">Market</label>
            <select
              id="market"
              value={market}
              onChange={(e) => setMarket(e.target.value)}
              className="mt-1 block w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
            >
              {markets.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="size" className="block text-sm font-medium text-gray-400">Size (USD)</label>
            <input
              type="number"
              id="size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="1000"
              className="mt-1 block w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          <div>
            <label htmlFor="leverage" className="block text-sm font-medium text-gray-400">Leverage: {leverage}x</label>
            <input
              type="range"
              id="leverage"
              min="1"
              max="100"
              value={leverage}
              onChange={(e) => setLeverage(parseInt(e.target.value))}
              className="mt-1 block w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button
                type="button"
                onClick={() => setDirection('Long')}
                className={`w-full py-2 text-sm font-semibold rounded-md transition-colors ${direction === 'Long' ? 'bg-green-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
                Long
            </button>
            <button
                type="button"
                onClick={() => setDirection('Short')}
                className={`w-full py-2 text-sm font-semibold rounded-md transition-colors ${direction === 'Short' ? 'bg-red-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
                Short
            </button>
          </div>

          <button
            type="submit"
            disabled={isExecuting || !market || !size}
            className="w-full bg-orange-500 text-white font-semibold py-2.5 px-4 rounded-md hover:bg-orange-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isExecuting ? (
                <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Executing...
                </>
            ) : "Execute Gasless Trade"}
          </button>
        </form>
      </Card.Content>
    </Card>
  );
};

export default TradeForm;
