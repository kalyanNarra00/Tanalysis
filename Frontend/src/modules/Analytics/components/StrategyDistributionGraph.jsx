import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const mockData = [
    { name: 'Trend Following', value: 50 },
    { name: 'Mean Reversion', value: 30 },
    { name: 'Scalping', value: 15 },
    { name: 'Breakout', value: 25 },
];

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'];

const StrategyDistributionGraph = ({ trades }) => {
    return (
        <div className="w-full h-full min-h-[300px]">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">Strategy Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={mockData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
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

export default StrategyDistributionGraph;
