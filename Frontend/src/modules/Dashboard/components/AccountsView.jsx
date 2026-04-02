import React from 'react';
import {
    Wallet,
    MoreVertical,
    Pencil,
    CheckCircle2,
    XCircle,
    DollarSign,
    Clock,
    Trash2,
    Plus
} from 'lucide-react';

const AccountsView = ({
    accounts,
    totalAccounts,
    combinedBalance,
    totalAccountPnl,
    formatCurrency,
    openMenuId,
    setOpenMenuId,
    handleUpdateStatus,
    handleDeleteAccount,
    setIsAddAccountModalOpen
}) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Total Accounts", value: totalAccounts, icon: Wallet, color: "emerald", iconColor: "text-[#10b981]" },
                    { label: "Combined Balance", value: formatCurrency(combinedBalance), icon: Wallet, color: "purple", iconColor: "text-purple-400" },
                    { label: "Total P&L", value: formatCurrency(totalAccountPnl), icon: Wallet, color: "red", iconColor: "text-red-400" },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-8 hover:border-white/10 hover:bg-white/[0.02] transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center ${stat.iconColor} group-hover:scale-110 transition-transform`}>
                                <stat.icon size={20} />
                            </div>
                        </div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-2">{stat.label}</p>
                        <p className={`text-3xl font-bold tracking-tight ${stat.label === 'Total P&L' ? (totalAccountPnl >= 0 ? 'text-[#10b981]' : 'text-red-500') : 'text-white'}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts.map((account) => {
                    const pnl = (account.CurrentBalance || 0) - (account.InitialBalance || 0);
                    const pnlPercent = (pnl / (account.InitialBalance || 1)) * 100;

                    return (
                        <div key={account.AccountId} className="bg-[#0d0f14] border border-white/5 rounded-[32px] p-6 hover:border-[#10b981]/30 transition-all group cursor-pointer relative overflow-visible">
                            <div className="absolute top-0 right-0 p-4 z-20">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenMenuId(openMenuId === account.AccountId ? null : account.AccountId);
                                    }}
                                    className="p-2 hover:bg-white/5 rounded-full transition-colors relative"
                                >
                                    <MoreVertical size={18} className="text-slate-600 hover:text-white transition-colors" />

                                    {/* Actions Dropdown */}
                                    {openMenuId === account.AccountId && (
                                        <div className="absolute top-full right-0 mt-2 w-56 bg-[#0d0f14] border border-white/10 rounded-2xl shadow-2xl py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-200 shadow-emerald-900/10 z-50">
                                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-white transition-all text-xs font-bold">
                                                <Pencil size={14} /> Edit Account
                                            </button>
                                            <div className="h-px bg-white/5 my-1" />
                                            <button
                                                onClick={() => handleUpdateStatus(account.AccountId, 'Active')}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-[#10b981] transition-all text-xs font-bold"
                                            >
                                                <CheckCircle2 size={14} className="text-[#10b981]" /> Mark Active
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(account.AccountId, 'Breached')}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-red-500 transition-all text-xs font-bold"
                                            >
                                                <XCircle size={14} className="text-red-500" /> Mark Breached
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(account.AccountId, 'Passed')}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-[#10b981] transition-all text-xs font-bold"
                                            >
                                                <CheckCircle2 size={14} className="text-[#10b981]" /> Mark Passed
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(account.AccountId, 'Withdrawn')}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-yellow-500 transition-all text-xs font-bold"
                                            >
                                                <DollarSign size={14} className="text-yellow-500" /> Mark Withdrawn
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(account.AccountId, 'Inactive')}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-slate-100 transition-all text-xs font-bold"
                                            >
                                                <Clock size={14} className="text-slate-500" /> Mark Inactive
                                            </button>
                                            <div className="h-px bg-white/5 my-1" />
                                            <button
                                                onClick={() => handleDeleteAccount(account.AccountId)}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all text-xs font-bold"
                                            >
                                                <Trash2 size={14} className="text-red-500" /> Delete Account
                                            </button>
                                        </div>
                                    )}
                                </button>
                            </div>
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-12 h-12 bg-[#1c2128] rounded-2xl flex items-center justify-center border border-white/5 group-hover:border-[#10b981]/30 transition-all">
                                    <Wallet size={20} className="text-slate-400 group-hover:text-[#10b981] transition-all" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="text-white font-bold leading-tight">{account.AccountName}</h4>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${account.Status === 'Active' ? 'bg-[#10b981]/10 text-[#10b981]' :
                                            account.Status === 'Breached' ? 'bg-red-500/10 text-red-500' :
                                                'bg-slate-500/10 text-slate-500'
                                            }`}>
                                            {account.Status}
                                        </span>
                                    </div>
                                    <p className="text-slate-500 text-xs font-medium">{account.Broker}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest mb-1">{account.AccountType}</p>
                                        <p className="text-white text-lg font-bold">{account.Currency} {account.CurrentBalance?.toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest mb-1">P&L</p>
                                        <p className={`${pnl >= 0 ? 'text-[#10b981]' : 'text-red-400'} text-sm font-bold`}>
                                            {account.Currency} {pnl >= 0 ? '+' : ''}{pnl.toLocaleString()} ({pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(2)}%)
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Add New Account Placeholder */}
                <button
                    onClick={() => setIsAddAccountModalOpen(true)}
                    className="bg-[#0d0f14]/50 border-2 border-dashed border-white/5 rounded-[32px] p-6 flex flex-col items-center justify-center gap-3 hover:border-[#10b981]/30 hover:bg-white/[0.02] transition-all group min-h-[180px]"
                >
                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-[#10b981]/10 group-hover:text-[#10b981] transition-all">
                        <Plus size={20} />
                    </div>
                    <span className="text-slate-500 font-bold text-sm group-hover:text-white transition-all">Add New Account</span>
                </button>
            </div>
        </div>
    );
};

export default AccountsView;
