import React from 'react';
import {
    ChevronDown,
    TrendingUp,
    Percent,
    Activity,
    Trophy
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const HomeView = ({
    totalPnl,
    winRate,
    totalTrades,
    profitFactor,
    performanceData,
    winRateData,
    timeframes,
    activeTimeframe,
    setActiveTimeframe,
    trades,
    COLORS
}) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-[#0d0f14] p-1 rounded-xl border border-white/5">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-400">
                        📊 Account:
                        <span className="text-white flex items-center gap-1">
                            All Accounts <ChevronDown size={14} />
                        </span>
                    </button>
                </div>
                <div className="flex items-center gap-1 bg-[#0d0f14] p-1 rounded-xl border border-white/5 overflow-x-auto">
                    {timeframes.map((tf, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveTimeframe(tf)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTimeframe === tf
                                ? 'bg-white/10 text-white shadow-lg'
                                : 'text-slate-500 hover:text-slate-300'
                                }`}
                        >
                            {tf}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Total P&L", value: `$${totalPnl}`, sub: "Total Returns", icon: TrendingUp, color: "emerald", iconColor: "text-[#10b981]" },
                    { label: "Win Rate", value: `${winRate}%`, sub: `${winRate}% avg`, icon: Percent, color: "emerald", iconColor: "text-[#10b981]" },
                    { label: "Total Trades", value: `${totalTrades}`, sub: `${trades.filter(t => new Date(t.openDate).getMonth() === new Date().getMonth()).length} this month`, icon: Activity, color: "indigo", iconColor: "text-indigo-400" },
                    { label: "Profit Factor", value: `${profitFactor}`, sub: "Historical", icon: Trophy, color: "purple", iconColor: "text-purple-400" },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center ${stat.iconColor} group-hover:scale-110 transition-transform`}>
                                <stat.icon size={20} />
                            </div>
                            <span className="text-xs font-bold text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded-lg">
                                {stat.sub}
                            </span>
                        </div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className="text-white text-2xl font-bold tracking-tight">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 flex flex-col h-[400px]">
                    <div className="mb-6">
                        <h3 className="text-white font-bold text-lg">Equity Curve</h3>
                        <p className="text-slate-500 text-xs italic">Cumulative P&L over time</p>
                    </div>
                    <div className="flex-1 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={performanceData}>
                                <defs>
                                    <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#475569', fontSize: 10 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#475569', fontSize: 10 }}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0d0f14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="pnl"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorPnl)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 flex flex-col items-center">
                    <div className="w-full mb-6">
                        <h3 className="text-white font-bold text-lg">Win Rate</h3>
                    </div>
                    <div className="relative w-full aspect-square flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={winRateData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={90}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {winRateData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-white text-3xl font-bold">{winRate}%</span>
                            <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Accuracy</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeView;
