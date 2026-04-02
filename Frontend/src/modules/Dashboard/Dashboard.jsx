import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../Auth/slices/authSlice";
import { getTrades, reset as resetTrades } from "../Trades/slices/tradeSlice";
import { getAccounts, updateAccountStatus, deleteAccount, reset as resetAccounts } from "../Accounts/slices/accountSlice";
import AddTrade from "../Trades/components/AddTrade";
import ImportTrade from "../Trades/components/ImportTrade";
import AddAccount from "../Accounts/components/AddAccount";

// New Sub-components
import Sidebar from "./components/Sidebar";
import DashboardHeader from "./components/DashboardHeader";
import HomeView from "./components/HomeView";
import JournalView from "./components/JournalView";
import AccountsView from "./components/AccountsView";
import SettingsView from "./components/SettingsView";
import GoalsView from "./components/GoalsView";


const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { trades, isLoading, isError, message, currentPage, totalPages, totalCount } = useSelector((state) => state.trade);
    const { accounts, isLoading: accountsLoading } = useSelector((state) => state.account);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const [isAddAccountModalOpen, setIsAddAccountModalOpen] = useState(false);
    const [openMenuId, setOpenMenuId] = useState(null);
    const [activeTimeframe, setActiveTimeframe] = useState('7 days');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [viewMode, setViewMode] = useState('list'); // 'list' | 'calendar'

    // Settings State
    const [settings, setSettings] = useState({
        emailNotifications: true,
        toastAlerts: true
    });

    // Change Password State
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Close account menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setOpenMenuId(null);
        if (openMenuId) {
            window.addEventListener('click', handleClickOutside);
        }
        return () => window.removeEventListener('click', handleClickOutside);
    }, [openMenuId]);

    const [currentDate, setCurrentDate] = useState(new Date());

    const goToPrevMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    };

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
        } else {
            dispatch(getTrades({ userId: user.UserId || user.id, page: 1, limit: 50 }));
            dispatch(getAccounts(user.UserId || user.id));
        }

        return () => {
            dispatch(resetTrades());
            dispatch(resetAccounts());
        };
    }, [user, navigate, dispatch]);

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

    const handleUpdateStatus = (accountId, newStatus) => {
        dispatch(updateAccountStatus({ accountId, status: newStatus }));
        setOpenMenuId(null); // Close the dropdown after action
    };

    const handleLoadMore = () => {
        if (currentPage < totalPages && !isLoading) {
            dispatch(getTrades({ userId: user.UserId || user.id, page: currentPage + 1, limit: 50 }));
        }
    };

    const handleDeleteAccount = (accountId) => {
        if (window.confirm('Are you sure you want to delete this account? This action cannot be undone.')) {
            dispatch(deleteAccount(accountId));
            setOpenMenuId(null); // Close the dropdown after action
        }
    };

    if (!user) {
        return null;
    }

    // Calculate Real Stats using useMemo
    const {
        totalTrades,
        closedTrades,
        winningTrades,
        winRate,
        totalPnl,
        grossProfit,
        grossLoss,
        profitFactor
    } = useMemo(() => {
        const totalTrades = trades.length;
        const closedTrades = trades.filter(t => t.status === 'CLOSED');
        const winningTrades = closedTrades.filter(t => t.pnl > 0);
        const winRate = closedTrades.length > 0 ? ((winningTrades.length / closedTrades.length) * 100).toFixed(1) : "0.0";
        const totalPnl = trades.reduce((acc, t) => acc + (Number(t.pnl) || 0), 0).toFixed(2);
        const grossProfit = closedTrades.filter(t => t.pnl > 0).reduce((acc, t) => acc + Number(t.pnl), 0);
        const grossLoss = Math.abs(closedTrades.filter(t => t.pnl < 0).reduce((acc, t) => acc + Number(t.pnl), 0));
        const profitFactor = grossLoss > 0 ? (grossProfit / grossLoss).toFixed(2) : (grossProfit > 0 ? "∞" : "0.00");
        return { totalTrades, closedTrades, winningTrades, winRate, totalPnl, grossProfit, grossLoss, profitFactor };
    }, [trades]);

    // Calculate Win Streak & Drawdown
    const {
        maxDrawdownPercent,
        performanceData,
        sortedTrades
    } = useMemo(() => {
        let currentStreak = 0;
        let maxWinStreak = 0;
        let peak = 0;
        let maxDrawdownValue = 0;
        let runningPnl = 0;

        const sortedTrades = [...trades].sort((a, b) => new Date(a.openDate) - new Date(b.openDate));

        sortedTrades.forEach(t => {
            const pnl = Number(t.pnl) || 0;

            // Streak
            if (t.status === 'CLOSED') {
                if (pnl > 0) {
                    currentStreak++;
                    maxWinStreak = Math.max(maxWinStreak, currentStreak);
                } else {
                    currentStreak = 0;
                }
            }

            // Drawdown
            runningPnl += pnl;
            peak = Math.max(peak, runningPnl);
            const drawdown = peak - runningPnl;
            maxDrawdownValue = Math.max(maxDrawdownValue, drawdown);
        });

        const maxDrawdownPercent = peak > 0 ? ((maxDrawdownValue / peak) * 100).toFixed(2) : "0.00";

        // Process Equity Curve Data
        let cumulativePnl = 0;
        const performanceData = sortedTrades.map((t) => {
            cumulativePnl += (Number(t.pnl) || 0);
            return {
                name: new Date(t.openDate).toLocaleDateString(),
                pnl: cumulativePnl,
                tradePnl: t.pnl
            };
        });

        // If no trades, show flat line
        if (performanceData.length === 0) {
            performanceData.push({ name: 'Start', pnl: 0 });
        }

        return { maxDrawdownPercent, performanceData, sortedTrades };
    }, [trades]);

    const winRateData = useMemo(() => {
        const data = [
            { name: 'Wins', value: winningTrades.length || (closedTrades.length === 0 ? 0 : 0) },
            { name: 'Losses', value: (closedTrades.length - winningTrades.length) || (closedTrades.length === 0 ? 0 : 0) },
        ];
        // Default chart data if no closed trades
        if (closedTrades.length === 0) {
            data[0].value = 0;
            data[1].value = 1; // Show empty state correctly
        }
        return data;
    }, [winningTrades.length, closedTrades.length]);

    const COLORS = ['#10b981', '#ef4444'];

    // Calendar Logic
    const getDaysInMonth = useCallback((year, month) => new Date(year, month + 1, 0).getDate(), []);
    const getFirstDayOfMonth = useCallback((year, month) => new Date(year, month, 1).getDay(), []);

    const renderCalendar = useCallback(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const prevMonthDays = getDaysInMonth(year, month - 1);

        const days = [];
        // Padding for previous month
        for (let i = firstDay - 1; i >= 0; i--) {
            days.push({ day: prevMonthDays - i, currentMonth: false, date: new Date(year, month - 1, prevMonthDays - i) });
        }
        // Current month days
        for (let i = 1; i <= daysInMonth; i++) {
            days.push({ day: i, currentMonth: true, date: new Date(year, month, i) });
        }
        // Padding for next month
        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            days.push({ day: i, currentMonth: false, date: new Date(year, month + 1, i) });
        }
        return days;
    }, [currentDate, getDaysInMonth, getFirstDayOfMonth]);

    const getDayTrades = useCallback((date) => {
        return trades.filter(t => {
            const tradeDate = new Date(t.openDate);
            return tradeDate.getDate() === date.getDate() &&
                tradeDate.getMonth() === date.getMonth() &&
                tradeDate.getFullYear() === date.getFullYear();
        });
    }, [trades]);

    const getDayPnl = useCallback((date) => {
        return getDayTrades(date).reduce((acc, t) => acc + (Number(t.pnl) || 0), 0);
    }, [getDayTrades]);

    const calendarDays = renderCalendar();
    const weeks = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
        weeks.push(calendarDays.slice(i, i + 7));
    }

    const monthName = currentDate.toLocaleString('default', { month: 'long' });
    const currentYear = currentDate.getFullYear();

    // Calculate Account Stats
    const { totalAccounts, combinedBalance, totalAccountPnl } = useMemo(() => {
        const totalAccounts = accounts.length;
        const combinedBalance = accounts.reduce((acc, account) => acc + (Number(account.CurrentBalance) || 0), 0);
        const totalAccountPnl = accounts.reduce((acc, account) => acc + ((Number(account.CurrentBalance) || 0) - (Number(account.InitialBalance) || 0)), 0);
        return { totalAccounts, combinedBalance, totalAccountPnl };
    }, [accounts]);

    const formatCurrency = useCallback((value) => {
        const numValue = Number(value);
        const sign = numValue >= 0 ? '' : '-';
        return `${sign}$${Math.abs(numValue).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    }, []);

    // Monthly Stats for Calendar
    const { monthlyTrades, monthlyProfitableDays, monthlyLossDays, monthlyPnl } = useMemo(() => {
        const monthlyTrades = trades.filter(t => {
            const d = new Date(t.openDate);
            return d.getMonth() === currentDate.getMonth() && d.getFullYear() === currentDate.getFullYear();
        });
        const monthlyProfitableDays = [...new Set(monthlyTrades.filter(t => t.pnl > 0).map(t => new Date(t.openDate).toDateString()))].length;
        const monthlyLossDays = [...new Set(monthlyTrades.filter(t => t.pnl < 0).map(t => new Date(t.openDate).toDateString()))].length;
        const monthlyPnl = monthlyTrades.reduce((acc, t) => acc + (Number(t.pnl) || 0), 0).toFixed(2);
        return { monthlyTrades, monthlyProfitableDays, monthlyLossDays, monthlyPnl };
    }, [trades, currentDate]);

    const timeframes = ['Last', '7 days', '30 days', '60 days', '90 days', '1 year', 'All time', 'Custom'];

    return (
        <div className="flex min-h-screen bg-[#0a0c10] text-slate-300 font-sans selection:bg-indigo-500/30">
            {/* Sidebar */}
            <Sidebar
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                handleLogout={handleLogout}
                navigate={navigate}
            />

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Header */}
                <DashboardHeader
                    activeTab={activeTab}
                    isFullscreen={isFullscreen}
                    toggleFullscreen={toggleFullscreen}
                    setIsImportModalOpen={setIsImportModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    setIsAddAccountModalOpen={setIsAddAccountModalOpen}
                />

                <div className="p-8 space-y-8 flex-1 overflow-y-auto custom-scrollbar">
                    {activeTab === 'dashboard' ? (
                        <HomeView
                            totalPnl={totalPnl}
                            winRate={winRate}
                            totalTrades={totalTrades}
                            profitFactor={profitFactor}
                            performanceData={performanceData}
                            winRateData={winRateData}
                            timeframes={timeframes}
                            activeTimeframe={activeTimeframe}
                            setActiveTimeframe={setActiveTimeframe}
                            trades={trades}
                            COLORS={COLORS}
                        />
                    ) : activeTab === 'journal' ? (
                        <JournalView
                            trades={trades}
                            activeTimeframe={activeTimeframe}
                            setActiveTimeframe={setActiveTimeframe}
                            viewMode={viewMode}
                            setViewMode={setViewMode}
                            currentDate={currentDate}
                            goToPrevMonth={goToPrevMonth}
                            goToNextMonth={goToNextMonth}
                            getDayTrades={getDayTrades}
                            getDayPnl={getDayPnl}
                            calendarDays={calendarDays}
                            weeks={weeks}
                            monthName={monthName}
                            currentYear={currentYear}
                            monthlyTrades={monthlyTrades}
                            monthlyProfitableDays={monthlyProfitableDays}
                            monthlyLossDays={monthlyLossDays}
                            monthlyPnl={monthlyPnl}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            handleLoadMore={handleLoadMore}
                            isLoading={isLoading}
                        />
                    ) : activeTab === 'accounts' ? (
                        <AccountsView
                            accounts={accounts}
                            totalAccounts={totalAccounts}
                            combinedBalance={combinedBalance}
                            totalAccountPnl={totalAccountPnl}
                            formatCurrency={formatCurrency}
                            openMenuId={openMenuId}
                            setOpenMenuId={setOpenMenuId}
                            handleUpdateStatus={handleUpdateStatus}
                            handleDeleteAccount={handleDeleteAccount}
                            setIsAddAccountModalOpen={setIsAddAccountModalOpen}
                        />
                    ) : activeTab === 'settings' ? (
                        <SettingsView
                            settings={settings}
                            setSettings={setSettings}
                            passwordForm={passwordForm}
                            setPasswordForm={setPasswordForm}
                        />
                    ) : activeTab === 'goals' ? (
                        <GoalsView />
                    ) : null}
                </div>
            </main>

            <AddTrade isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <ImportTrade isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} />
            <AddAccount isOpen={isAddAccountModalOpen} onClose={() => setIsAddAccountModalOpen(false)} />
        </div>
    );
};

export default Dashboard;
