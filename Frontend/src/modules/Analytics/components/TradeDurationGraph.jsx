import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { duration: '0-1h', trades: 12, pnl: 450 },
    { duration: '1-4h', trades: 8, pnl: 1200 },
    { duration: '4-24h', trades: 15, pnl: -300 },
    { duration: '1-3d', trades: 5, pnl: 800 },
    { duration: '3d+', trades: 3, pnl: 1500 },
];

const TradeDurationGraph = ({ trades }) => {
    return (
        <div className="w-full h-full min-h-[300px]">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">Trade Duration vs P&L</h3>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={mockData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis
                        dataKey="duration"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: '#ffffff05' }}
                        contentStyle={{ backgroundColor: '#0d0f14', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    />
                    <Bar dataKey="pnl" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TradeDurationGraph;
