import React from 'react';
import {
    Maximize,
    Minimize,
    Upload,
    Plus
} from 'lucide-react';

const DashboardHeader = ({
    activeTab,
    isFullscreen,
    toggleFullscreen,
    setIsImportModalOpen,
    setIsModalOpen,
    setIsAddAccountModalOpen
}) => {
    return (
        <header className="px-8 py-6 flex items-center justify-between border-b border-white/5 bg-[#0d0f14]/50 backdrop-blur-md sticky top-0 z-10">
            <div>
                <h1 className="text-white text-2xl font-bold tracking-tight capitalize">{activeTab}</h1>
                <p className="text-slate-500 text-sm italic">Track your trading performance</p>
            </div>
            <div className="flex items-center gap-3">
                <button
                    onClick={toggleFullscreen}
                    className="p-2 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                    {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                </button>
                {(activeTab === 'dashboard' || activeTab === 'journal') && (
                    <>
                        <button
                            onClick={() => setIsImportModalOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/5 transition-all text-slate-300"
                        >
                            <Upload size={16} />
                            Import Trade
                        </button>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-[#10b981] text-[#0a0c10] rounded-xl text-sm font-bold hover:bg-[#059669] transition-all shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)]"
                        >
                            <Plus size={16} strokeWidth={3} />
                            New Trade
                        </button>
                    </>
                )}
                {activeTab === 'accounts' && (
                    <button
                        onClick={() => setIsAddAccountModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-[#10b981] text-[#0a0c10] rounded-xl text-sm font-bold hover:bg-[#059669] transition-all shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)]"
                    >
                        <Plus size={16} strokeWidth={3} />
                        Add Account
                    </button>
                )}
            </div>
        </header>
    );
};

export default DashboardHeader;
