
import React, { useState } from 'react';
import Card from '../Card';

const CollateralCard = () => {
    const [amount, setAmount] = useState('');

    return (
        <Card>
            <Card.Title>Collateral</Card.Title>
            <Card.Content>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-400 mb-1">
                            Deposit Amount (BTC)
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                name="amount"
                                id="amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-orange-500 focus:border-orange-500"
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                    <button
                        type="button"
                        className="w-full bg-orange-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors disabled:bg-gray-600"
                    >
                        Deposit BTC
                    </button>
                </div>
            </Card.Content>
        </Card>
    );
}

export default CollateralCard;
