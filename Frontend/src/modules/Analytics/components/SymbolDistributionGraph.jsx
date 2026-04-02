import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const mockData = [
    { name: 'BTC/USD', value: 400 },
    { name: 'ETH/USD', value: 300 },
    { name: 'EUR/USD', value: 200 },
    { name: 'GOLD', value: 100 },
];

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

const SymbolDistributionGraph = ({ trades }) => {
    return (
        <div className="w-full h-full min-h-[300px]">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">Symbol Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={mockData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {mockData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0d0f14', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SymbolDistributionGraph;
