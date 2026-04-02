import React, { useState } from 'react';
import {
    Target,
    TrendingUp,
    ShieldCheck,
    Award,
    Plus,
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    Edit2,
    Trash2,
    Calendar,
    ChevronDown,
    Quote
} from 'lucide-react';

const GoalsView = () => {
    const [timeframe, setTimeframe] = useState('Weekly');
    const [selectedAccount, setSelectedAccount] = useState('All Accounts');

    const [goals, setGoals] = useState([
        {
            id: 'profit',
            title: 'Profit Target',
            type: timeframe.toUpperCase(),
            icon: Target,
            current: -1091.8,
            target: 5500,
            unit: '$',
            change: -20,
            color: '#10b981'
        },
        {
            id: 'winrate',
            title: 'Win Rate',
            type: timeframe.toUpperCase(),
            icon: TrendingUp,
            current: 0,
            target: 130, // Example target from screenshot
            unit: '%',
            change: 0,
            color: '#3b82f6'
        },
        {
            id: 'drawdown',
            title: 'Max Drawdown',
            type: timeframe.toUpperCase(),
            limit: true,
            icon: ShieldCheck,
            current: 0,
            target: 9,
            unit: '%',
            left: '100% left',
            status: 'success',
            color: '#f59e0b'
        },
        {
            id: 'trades',
            title: 'Max Trades',
            type: timeframe.toUpperCase(),
            limit: true,
            icon: Award,
            current: 1,
            target: 16,
            unit: 'trades',
            left: '94% left',
            status: 'success',
            color: '#8b5cf6'
        }
    ]);

    const [rules, setRules] = useState([
        "Wait for confirmation before entry",
        "Always set stop loss before entry",
        "No trading during high-impact news",
        "Never risk more than 1% per trade",
        "Stick to my trading plan",
        "Review trades weekly"
    ]);

    const GoalCard = ({ goal }) => {
        const progress = Math.min(Math.max((goal.current / goal.target) * 100, 0), 100);
        const Icon = goal.icon;

        return (
            <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 space-y-6 hover:border-white/10 transition-all shadow-xl relative overflow-hidden group">
                <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 group-hover:text-white transition-colors`}>
                            <Icon size={20} />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h4 className="text-white font-bold text-sm">{goal.title}</h4>
                                <span className="text-[10px] font-bold text-slate-500 bg-white/5 px-1.5 py-0.5 rounded leading-none">
                                    {goal.type}
                                </span>
                                {goal.limit && (
                                    <span className="text-[10px] font-bold text-amber-500/80 bg-amber-500/10 px-1.5 py-0.5 rounded leading-none">
                                        LIMIT
                                    </span>
                                )}
                            </div>
                            <p className="text-slate-500 text-xs mt-0.5">
                                {goal.limit ? 'Keep drawdown under limit' : goal.id === 'winrate' ? 'Maintain win rate goal' : 'Reach profit goal'}
                            </p>
                        </div>
                    </div>
                    {goal.status === 'success' && <CheckCircle2 className="text-[#10b981]" size={20} />}
                </div>

                <div className="flex items-end justify-between relative z-10">
                    <div className="space-y-1">
                        <div className="flex items-baseline gap-1.5">
                            <span className={`text-2xl font-bold ${goal.current < 0 ? 'text-red-400' : 'text-white'}`}>
                                {goal.unit === '$' ? (goal.current < 0 ? `-$${Math.abs(goal.current).toLocaleString()}` : `$${goal.current.toLocaleString()}`) : `${goal.current}${goal.unit === 'trades' ? ' trades' : '%'}`}
                            </span>
                            <span className="text-slate-500 text-sm font-medium">
                                / {goal.unit === '$' ? `$${goal.target.toLocaleString()}` : `${goal.target}${goal.unit === 'trades' ? ' trades' : '%'}`}
                            </span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className={`text-xs font-bold ${goal.left ? 'text-[#10b981]' : (goal.change < 0 ? 'text-red-400' : 'text-slate-500')}`}>
                            {goal.left || `${goal.change}%`}
                        </span>
                    </div>
                </div>

                <div className="h-2 bg-white/5 rounded-full overflow-hidden relative z-10">
                    <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                            width: `${goal.limit ? (100 - progress) : progress}%`,
                            backgroundColor: goal.current < 0 ? '#ef4444' : '#10b981',
                            boxShadow: `0 0 10px ${goal.current < 0 ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                        }}
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4">
            {/* Header and Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Goals & Rules</h2>
                    <p className="text-slate-500 text-[15px]">Track your trading objectives</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-[#0d0f14] border border-white/5 rounded-xl text-sm font-bold text-slate-300 hover:text-white transition-all">
                        <Calendar size={16} />
                        <span>All Accounts</span>
                        <ChevronDown size={14} className="text-slate-500" />
                    </button>

                    <div className="flex p-1 bg-[#0d0f14] border border-white/5 rounded-xl">
                        {['Weekly', 'Monthly'].map((t) => (
                            <button
                                key={t}
                                onClick={() => setTimeframe(t)}
                                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${timeframe === t
                                        ? 'bg-white/10 text-white shadow-lg'
                                        : 'text-slate-500 hover:text-slate-300'
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Date Navigation */}
            <div className="flex items-center justify-center gap-6">
                <button className="p-2 text-slate-500 hover:text-white transition-colors">
                    <ChevronLeft size={20} />
                </button>
                <div className="flex items-center gap-4">
                    <span className="text-white font-bold text-sm tracking-wide">Feb 23 - Mar 1, 2026</span>
                    <button className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">
                        Today
                    </button>
                </div>
                <button className="p-2 text-slate-500 hover:text-white transition-colors">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Goals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {goals.map(goal => (
                    <GoalCard key={goal.id} goal={goal} />
                ))}
            </div>

            {/* Trading Rules */}
            <div className="bg-[#0d0f14] border border-white/5 rounded-[32px] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">Trading Rules</h3>
                        <p className="text-slate-500 text-sm">6/6 followed this week</p>
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-[#10b981] text-[#0a0c10] rounded-xl text-sm font-bold hover:bg-[#059669] transition-all shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)]">
                        <Plus size={18} />
                        Add Rule
                    </button>
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {rules.map((rule, idx) => (
                        <div
                            key={idx}
                            className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl group hover:border-[#10b981]/30 transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-2 rounded-lg bg-[#10b981]/10 text-[#10b981]">
                                    <CheckCircle2 size={16} />
                                </div>
                                <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{rule}</span>
                            </div>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 text-slate-500 hover:text-[#10b981] transition-colors">
                                    <Edit2 size={14} />
                                </button>
                                <button className="p-2 text-slate-500 hover:text-red-400 transition-colors">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Motivational Quote */}
            <div className="bg-gradient-to-r from-white/[0.02] to-transparent border border-white/5 rounded-[24px] p-10 flex flex-col items-center text-center space-y-4">
                <div className="text-[#10b981]/20">
                    <Quote size={40} fill="currentColor" />
                </div>
                <div className="max-w-2xl">
                    <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed font-display">
                        "The goal of a successful trader is to make the best trades. Money is secondary."
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-3">
                        <div className="h-px w-6 bg-white/10" />
                        <span className="text-slate-500 font-bold text-sm tracking-widest uppercase">— Alexander Elder</span>
                        <div className="h-px w-6 bg-white/10" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GoalsView;
