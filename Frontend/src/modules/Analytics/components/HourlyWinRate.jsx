import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { hour: '09:00', winRate: 65 },
    { hour: '11:00', winRate: 45 },
    { hour: '13:00', winRate: 75 },
    { hour: '15:00', winRate: 55 },
    { hour: '17:00', winRate: 80 },
];

const HourlyWinRate = ({ trades }) => {
    return (
        <div className="w-full h-full min-h-[300px]">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">Hourly Win Rate (%)</h3>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={mockData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis
                        dataKey="hour"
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
                        domain={[0, 100]}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0d0f14', border: '1px solid #ffffff10', borderRadius: '12px' }}
                        itemStyle={{ color: '#8b5cf6' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="winRate"
                        stroke="#8b5cf6"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#0d0f14' }}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default HourlyWinRate;
