import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { date: '2023-01-01', equity: 10000 },
    { date: '2023-01-05', equity: 10500 },
    { date: '2023-01-10', equity: 10300 },
    { date: '2023-01-15', equity: 11000 },
    { date: '2023-01-20', equity: 10800 },
    { date: '2023-01-25', equity: 11500 },
    { date: '2023-01-30', equity: 12000 },
];

const EquityCurveGraph = ({ trades }) => {
    // In a real scenario, we would process 'trades' here. 
    // Using mockData for visualization.
    const data = trades && trades.length > 0 ? trades : mockData;

    return (
        <div className="w-full h-full min-h-[300px]">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">Equity Curve</h3>
            <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={mockData}>
                    <defs>
                        <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis
                        dataKey="date"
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
                        tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0d0f14', border: '1px solid #ffffff10', borderRadius: '12px' }}
                        itemStyle={{ color: '#10b981' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="equity"
                        stroke="#10b981"
                        fillOpacity={1}
                        fill="url(#colorEquity)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default EquityCurveGraph;
