import React from 'react';
import {
    Wallet,
    Activity,
    ChevronLeft,
    ChevronRight,
    Smile,
    Frown,
    TrendingUp
} from 'lucide-react';

const JournalView = ({
    trades,
    activeTimeframe,
    setActiveTimeframe,
    viewMode,
    setViewMode,
    currentDate,
    goToPrevMonth,
    goToNextMonth,
    getDayTrades,
    getDayPnl,
    calendarDays,
    weeks,
    monthName,
    currentYear,
    monthlyTrades,
    monthlyProfitableDays,
    monthlyLossDays,
    monthlyPnl,
    currentPage,
    totalPages,
    handleLoadMore,
    isLoading
}) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center gap-4 bg-[#0d0f14]/50 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2 bg-[#1c2128] px-3 py-2 rounded-xl border border-white/5">
                    <Wallet size={16} className="text-slate-500" />
                    <select className="bg-transparent text-sm font-medium text-white outline-none">
                        <option>All Accounts</option>
                        <option>FTMO Challenge</option>
                        <option>Funding Pips</option>
                    </select>
                </div>

                <div className="h-6 w-px bg-white/5" />

                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl overflow-x-auto max-w-full">
                    {['Last', '7 days', '30 days', '60 days', '90 days', '1 year', 'All time', 'Custom'].map((tf, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveTimeframe(tf)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTimeframe === tf
                                ? 'bg-[#10b981] text-[#0a0c10]'
                                : 'text-slate-500 hover:text-slate-300'
                                }`}
                        >
                            {tf}
                        </button>
                    ))}
                </div>

                <div className="ml-auto flex items-center gap-2">
                    <div className="flex bg-white/5 p-1 rounded-xl overflow-hidden">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#1c2128] text-white shadow-lg' : 'text-slate-500'}`}
                        >
                            Trades
                        </button>
                        <button
                            onClick={() => setViewMode('calendar')}
                            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${viewMode === 'calendar' ? 'bg-[#1c2128] text-white shadow-lg' : 'text-slate-500'}`}
                        >
                            Calendar
                        </button>
                    </div>
                </div>
            </div>

            {/* Secondary Filters */}
            <div className="flex items-center gap-6 text-slate-500 text-xs font-bold uppercase tracking-widest pl-2">
                <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                    <Activity size={14} />
                    Filters:
                </div>
                <select className="bg-transparent outline-none cursor-pointer hover:text-white">
                    <option>All Symbols</option>
                    <option>EURUSD</option>
                    <option>GBPUSD</option>
                    <option>NAS100</option>
                </select>
                <select className="bg-transparent outline-none cursor-pointer hover:text-white">
                    <option>All Outcomes</option>
                    <option>Winner</option>
                    <option>Loss</option>
                    <option>Break Even</option>
                </select>
            </div>

            {/* Conditional Display for Journal View */}
            {viewMode === 'list' ? (
                /* Full Trade Table */
                <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="text-slate-500 border-b border-white/5">
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Symbol</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Account</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Direction</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Entry</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Exit</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Size</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">R:R</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px]">Outcome</th>
                                    <th className="px-6 py-5 font-medium uppercase tracking-wider text-[10px] text-right">P&L</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {trades.length > 0 ? (
                                    trades.map((trade, idx) => (
                                        <tr key={idx} className="group hover:bg-white/[0.02] transition-colors">
                                            <td className="px-6 py-4 text-white font-bold">{trade.symbol}</td>
                                            <td className="px-6 py-4 text-slate-400">Default</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${trade.side === 'BUY' ? 'bg-[#10b981]/10 text-[#10b981]' : 'bg-[#ef4444]/10 text-[#ef4444]'}`}>
                                                    {trade.side}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-300 font-mono">{trade.entryPrice}</td>
                                            <td className="px-6 py-4 text-slate-300 font-mono">{trade.exitPrice || '-'}</td>
                                            <td className="px-6 py-4 text-slate-400">{trade.quantity}</td>
                                            <td className="px-6 py-4 text-indigo-400 font-bold">{trade.riskReward || '0.00'}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${Number(trade.pnl) >= 0 ? 'bg-[#10b981]/10 text-[#10b981]' : 'bg-[#ef4444]/10 text-[#ef4444]'}`}>
                                                    {Number(trade.pnl) >= 0 ? 'WINNER' : 'LOSS'}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 text-right font-bold ${Number(trade.pnl) >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                                                {Number(trade.pnl) >= 0 ? '+' : ''}${trade.pnl || '0.00'}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="py-20 text-center text-slate-600 font-medium">
                                            No trades found in this timeframe
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {currentPage < totalPages && (
                        <div className="p-6 flex justify-center border-t border-white/5">
                            <button
                                onClick={handleLoadMore}
                                disabled={isLoading}
                                className="px-6 py-2 bg-[#1c2128] hover:bg-white/5 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all border border-white/5 hover:border-white/10"
                            >
                                {isLoading ? 'Loading...' : 'Load More Trades'}
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                /* Calendar View */
                <div className="space-y-6">
                    <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-8">
                        <div className="flex items-center justify-between mb-8">
                            <button onClick={goToPrevMonth} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                                <ChevronLeft size={20} />
                            </button>
                            <h2 className="text-white text-xl font-bold">{monthName} {currentYear}</h2>
                            <button onClick={goToNextMonth} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        <div className="grid grid-cols-8 gap-px bg-white/5 rounded-xl overflow-hidden border border-white/5">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Weekly'].map(day => (
                                <div key={day} className="bg-[#0a0c10] py-3 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                    {day}
                                </div>
                            ))}
                            {calendarDays.map((dateObj, idx) => {
                                const pnl = getDayPnl(dateObj.date);
                                const dayTrades = getDayTrades(dateObj.date);
                                const hasTrades = dayTrades.length > 0;
                                const isToday = dateObj.date.toDateString() === new Date().toDateString();

                                const content = (
                                    <div key={idx} className={`bg-[#0d0f14] min-h-[100px] p-3 border-t border-l border-white/5 transition-all hover:bg-white/[0.02] ${!dateObj.currentMonth ? 'opacity-30' : ''}`}>
                                        <div className="flex justify-between items-start">
                                            <span className={`text-xs font-medium ${isToday ? 'bg-[#10b981] text-[#0a0c10] w-6 h-6 flex items-center justify-center rounded-lg font-bold' : 'text-slate-500'}`}>
                                                {dateObj.day}
                                            </span>
                                            {hasTrades && (
                                                <span className={`text-[10px] font-bold ${pnl >= 0 ? 'text-[#10b981]' : 'text-red-400'}`}>
                                                    {pnl >= 0 ? '+' : ''}${pnl.toFixed(0)}
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-2 flex flex-wrap gap-1">
                                            {dayTrades.slice(0, 3).map((t, i) => (
                                                <div key={i} className={`w-1.5 h-1.5 rounded-full ${Number(t.pnl) >= 0 ? 'bg-[#10b981]' : 'bg-red-500'}`} title={`${t.symbol}: $${t.pnl}`} />
                                            ))}
                                        </div>
                                    </div>
                                );

                                if ((idx + 1) % 7 === 0) {
                                    const weekNum = Math.floor(idx / 7);
                                    const weekDays = weeks[weekNum];
                                    const weekPnl = weekDays ? weekDays.reduce((acc, d) => acc + getDayPnl(d.date), 0) : 0;
                                    return [
                                        content,
                                        <div key={`weekly-${weekNum}`} className="bg-[#0a0c10] min-h-[100px] p-3 flex flex-col items-center justify-center border-t border-l border-white/5">
                                            <span className="text-[10px] text-slate-600 font-bold uppercase mb-1">Total</span>
                                            <span className={`text-sm font-bold ${weekPnl >= 0 ? 'text-[#10b981]' : 'text-red-400'}`}>
                                                {weekPnl !== 0 ? `${weekPnl >= 0 ? '+' : ''}$${weekPnl.toFixed(0)}` : '--'}
                                            </span>
                                        </div>
                                    ];
                                }
                                return content;
                            })}
                        </div>

                        <div className="mt-8 flex items-center justify-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-md bg-[#10b981]/20 border border-[#10b981]/40" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Profitable Day</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-md bg-red-500/20 border border-red-500/40" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Loss Day</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-lg border-2 border-[#10b981]" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Today</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { label: "Trading Days", value: monthlyTrades.length, icon: Activity, color: "text-blue-400" },
                            { label: "Profitable Days", value: monthlyProfitableDays, icon: Smile, color: "text-[#10b981]" },
                            { label: "Loss Days", value: monthlyLossDays, icon: Frown, color: "text-red-400" },
                            { label: "Monthly P&L", value: `$${monthlyPnl}`, icon: TrendingUp, color: "text-indigo-400" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:bg-white/[0.02] transition-all">
                                <div className="flex justify-between items-start mb-2 text-slate-500">
                                    <stat.icon size={16} />
                                </div>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default JournalView;
