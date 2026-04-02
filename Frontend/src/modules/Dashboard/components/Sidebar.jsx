import React from 'react';
import {
    LayoutDashboard,
    Wallet,
    FileText,
    BarChart3,
    Settings,
    Activity,
    PanelLeftClose,
    PanelLeftOpen,
    User,
    LogOut,
    Target
} from 'lucide-react';

const Sidebar = ({
    isSidebarOpen,
    setIsSidebarOpen,
    activeTab,
    setActiveTab,
    handleLogout,
    navigate
}) => {
    const sidebarLinks = [
        { id: 'dashboard', icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { id: 'accounts', icon: Wallet, label: "Accounts", path: "#" },
        { id: 'journal', icon: FileText, label: "Journal", path: "#" },
        { id: 'analytics', icon: BarChart3, label: "Analytics", path: "/analytics" },
        { id: 'goals', icon: Target, label: "Goals", path: "/goals" },
        { id: 'settings', icon: Settings, label: "Settings", path: "#" },
    ];

    return (
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} border-r border-white/5 bg-[#0d0f14] flex flex-col sticky top-0 h-screen transition-all duration-300 ease-in-out z-30`}>
            <div className="p-6 flex items-center gap-3 justify-between">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-8 h-8 min-w-[32px] bg-[#10b981] rounded-lg flex items-center justify-center">
                        <Activity className="text-[#0a0c10] w-5 h-5" />
                    </div>
                    {isSidebarOpen && <span className="text-white font-bold text-xl tracking-tight whitespace-nowrap">FlashTrad</span>}
                </div>
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="text-slate-500 hover:text-white transition-colors p-1"
                >
                    {isSidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
                </button>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1 overflow-hidden">
                {sidebarLinks.map((link, idx) => (
                    <button
                        key={idx}
                        onClick={() => {
                            if (link.path === '/analytics') navigate('/analytics');
                            else if (['dashboard', 'journal', 'accounts', 'settings', 'goals'].includes(link.id)) setActiveTab(link.id);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${activeTab === link.id || (link.path === '/dashboard' && activeTab === 'dashboard')
                            ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/10'
                            : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                            }`}
                    >
                        <link.icon size={18} className="min-w-[18px]" />
                        {isSidebarOpen && <span className="text-sm font-medium whitespace-nowrap">{link.label}</span>}
                        {activeTab === link.id && isSidebarOpen && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#10b981]" />}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-white/5 space-y-1 overflow-hidden">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-white/5 hover:text-slate-300 transition-all">
                    <User size={18} className="min-w-[18px]" />
                    {isSidebarOpen && <span className="text-sm font-medium whitespace-nowrap">Profile</span>}
                </button>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition-all"
                >
                    <LogOut size={18} className="min-w-[18px]" />
                    {isSidebarOpen && <span className="text-sm font-medium whitespace-nowrap">Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
