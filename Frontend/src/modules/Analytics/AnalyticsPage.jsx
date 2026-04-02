import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../Auth/slices/authSlice";
import { getTrades, reset as resetTrades } from "../Trades/slices/tradeSlice";
import EquityCurveGraph from "./components/EquityCurveGraph";
import DailyPandL from "./components/DailyPandL";
import HourlyWinRate from "./components/HourlyWinRate";
import TradeDurationGraph from "./components/TradeDurationGraph";
import SymbolDistributionGraph from "./components/SymbolDistributionGraph";
import StrategyDistributionGraph from "./components/StrategyDistributionGraph";
import {
    LayoutDashboard,
    Wallet,
    FileText,
    BarChart3,
    Target,
    Settings,
    User,
    LogOut,
    Plus,
    ChevronDown,
    Activity,
    PanelLeftClose,
    PanelLeftOpen,
    Maximize,
    Minimize
} from "lucide-react";

const AnalyticsPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { trades } = useSelector((state) => state.trade);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    useEffect(() => {
        if (!user) {
            navigate('/login');
        } else if (trades.length === 0) {
            dispatch(getTrades(user.id));
        }
    }, [user, navigate, dispatch, trades.length]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const sidebarLinks = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: Wallet, label: "Accounts", path: "#" },
        { icon: FileText, label: "Journal", path: "#" },
        { icon: BarChart3, label: "Analytics", active: true, path: "/analytics" },
        { icon: Target, label: "Goals", path: "#" },
        { icon: Settings, label: "Settings", path: "#" },
    ];

    if (!user) return null;

    return (
        <div className="flex min-h-screen bg-[#0a0c10] text-slate-300 font-sans selection:bg-indigo-500/30">
            {/* Sidebar */}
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
                        <Link
                            key={idx}
                            to={link.path}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${link.active
                                ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/10'
                                : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                                }`}
                        >
                            <link.icon size={18} className="min-w-[18px]" />
                            {isSidebarOpen && <span className="text-sm font-medium whitespace-nowrap">{link.label}</span>}
                            {link.active && isSidebarOpen && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#10b981]" />}
                        </Link>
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

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <header className="px-8 py-6 flex items-center justify-between border-b border-white/5 bg-[#0d0f14]/50 backdrop-blur-md sticky top-0 z-10">
                    <div>
                        <h1 className="text-white text-2xl font-bold tracking-tight">Advanced Analytics</h1>
                        <p className="text-slate-500 text-sm">Detailed performance breakdown</p>
                    </div>
                    <button
                        onClick={toggleFullscreen}
                        className="p-2 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                        title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                    >
                        {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                    </button>
                </header>

                <div className="p-8 space-y-8 flex-1 overflow-y-auto custom-scrollbar">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all">
                            <EquityCurveGraph trades={trades} />
                        </div>
                        <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all">
                            <DailyPandL trades={trades} />
                        </div>
                        <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all">
                            <HourlyWinRate trades={trades} />
                        </div>
                        <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all">
                            <TradeDurationGraph trades={trades} />
                        </div>
                        <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all">
                            <SymbolDistributionGraph trades={trades} />
                        </div>
                        <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] p-6 hover:border-white/10 hover:bg-white/[0.02] transition-all">
                            <StrategyDistributionGraph trades={trades} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AnalyticsPage;
