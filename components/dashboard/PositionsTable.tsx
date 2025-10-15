
import React from 'react';
import Card from '../Card';
import type { Position } from '../../types';

interface PositionsTableProps {
  positions: Position[];
}

const PositionsTable: React.FC<PositionsTableProps> = ({ positions }) => {
  return (
    <Card>
      <Card.Title>Open Positions</Card.Title>
      <Card.Content className="!p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-sm text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-gray-800">
              <tr>
                <th scope="col" className="px-6 py-3">Market</th>
                <th scope="col" className="px-6 py-3">Direction</th>
                <th scope="col" className="px-6 py-3">Size (USD)</th>
                <th scope="col" className="px-6 py-3">Leverage</th>
                <th scope="col" className="px-6 py-3">Entry Price</th>
                <th scope="col" className="px-6 py-3">PNL</th>
                <th scope="col" className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {positions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500">No open positions</td>
                </tr>
              ) : (
                positions.map((pos) => (
                  <tr key={pos.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                    <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">{pos.market}</th>
                    <td className={`px-6 py-4 ${pos.direction === 'Long' ? 'text-green-400' : 'text-red-400'}`}>
                      {pos.direction}
                    </td>
                    <td className="px-6 py-4">{pos.size.toLocaleString()}</td>
                    <td className="px-6 py-4">{pos.leverage}x</td>
                    <td className="px-6 py-4">${pos.entryPrice.toLocaleString()}</td>
                    <td className={`px-6 py-4 ${pos.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>${pos.pnl.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <button className="font-medium text-orange-500 hover:underline">Close</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card.Content>
    </Card>
  );
};

export default PositionsTable;
