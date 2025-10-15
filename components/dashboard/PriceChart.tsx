
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '12:00', price: 68500 },
  { name: '13:00', price: 68750 },
  { name: '14:00', price: 68600 },
  { name: '15:00', price: 69100 },
  { name: '16:00', price: 68900 },
  { name: '17:00', price: 69250 },
  { name: '18:00', price: 69400 },
  { name: '19:00', price: 69300 },
  { name: '20:00', price: 69700 },
  { name: '21:00', price: 69550 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-gray-700 p-2 rounded-md shadow-lg">
        <p className="label text-sm text-gray-400">{`${label}`}</p>
        <p className="intro text-md font-bold text-orange-400">{`$${payload[0].value.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

const PriceChart = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey="name" stroke="#A0AEC0" tick={{ fontSize: 12 }} />
          <YAxis stroke="#A0AEC0" tick={{ fontSize: 12 }} domain={['dataMin - 100', 'dataMax + 100']} tickFormatter={(value) => `$${Number(value).toLocaleString()}`} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="price" stroke="#F7931A" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
