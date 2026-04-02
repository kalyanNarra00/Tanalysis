import React, { useState } from 'react';
import {
    X,
    Plus,
    RotateCcw,
    Download,
    Trash2,
    Database,
    LayoutList,
    ChevronRight,
    Bell,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react';
import axios from 'axios';

const TagSection = ({ title, description, category, tags, handleRemoveTag, handleAddTag }) => (
    <div className="space-y-4">
        <div>
            <h4 className="text-white font-semibold text-[15px]">{title}</h4>
            <p className="text-slate-500 text-[13px]">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
                <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#1c2128] border border-white/5 rounded-full text-[13px] text-slate-300 group hover:border-[#10b981]/30 transition-all"
                >
                    <span>{tag}</span>
                    <button
                        onClick={() => handleRemoveTag(category, tag)}
                        className="text-slate-600 hover:text-red-400 transition-colors"
                    >
                        <X size={14} />
                    </button>
                </div>
            ))}
            <button
                onClick={() => handleAddTag(category)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1c2128] border border-white/5 rounded-full text-[13px] text-[#10b981] font-medium hover:bg-[#10b981]/10 transition-all"
            >
                <Plus size={14} />
                <span>Add</span>
            </button>
        </div>
    </div>
);

const SettingsView = ({
    settings,
    setSettings,
    passwordForm,
    setPasswordForm
}) => {
    // Default Options
    const defaultOptions = {
        setups: ["Breakout", "Support Bounce", "Resistance Rejection", "Trend Continuation", "Range Trade", "News Trade", "Blads Strategy"],
        newsEvents: ["NFP Release", "FOMC Meeting", "CPI Data", "GDP Report", "Interest Rate Decision", "Employment Data"],
        sessions: ["Asian", "London Open", "London Close", "NY Open", "NY PM", "London/NY Overlap", "Asia Open"],
        marketConditions: ["Trending", "Ranging", "Choppy", "High Volatility", "Low Volatility", "Consolidation"],
        mistakes: ["FOMO", "Early Entry", "Late Entry", "Early Exit", "Moved Stop Loss", "Wrong Position Size", "Revenge Trade", "Overtrading", "No Stop Loss"]
    };

    // State for categories (Local for now, could be moved to global state later)
    const [options, setOptions] = useState(defaultOptions);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

    // Manage local password form state instead of props
    const [localPasswordForm, setLocalPasswordForm] = useState({
        currentPassword: '',
        newPassword: ''
    });

    const handleRemoveTag = (category, tagToRemove) => {
        setOptions(prev => ({
            ...prev,
            [category]: prev[category].filter(tag => tag !== tagToRemove)
        }));
    };

    const handleAddTag = (category) => {
        const value = prompt(`Add new ${category.slice(0, -1)}:`);
        if (value && value.trim()) {
            setOptions(prev => ({
                ...prev,
                [category]: [...prev[category], value.trim()]
            }));
        }
    };

    const handleResetAll = () => {
        if (window.confirm("Are you sure you want to reset all options to defaults?")) {
            setOptions(defaultOptions);
        }
    };

    const handleWipeData = async () => {
        if (window.confirm("Are you ABSOLUTELY sure you want to wipe all your data? This action cannot be undone.")) {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                const token = user ? user.token : '';
                await axios.delete('http://localhost:5000/api/users/wipe-data', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                alert("All data wiped successfully");
                window.location.reload();
            } catch (error) {
                console.error('Error wiping data:', error);
                alert("Failed to wipe data");
            }
        }
    };

    const handleExportData = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user || !user.id || !user.token) {
                alert("User not authenticated.");
                return;
            }

            const response = await axios.get(`http://localhost:5000/api/trades/${user.id}`, {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            });

            const trades = response.data.trades;
            if (!trades || trades.length === 0) {
                alert("No data available to export.");
                return;
            }

            // Convert JSON to CSV
            const headers = Object.keys(trades[0]);
            const csvRows = [];

            // Add header row
            csvRows.push(headers.join(','));

            // Add data rows
            for (const row of trades) {
                const values = headers.map(header => {
                    const value = row[header];
                    const stringValue = value === null || value === undefined ? '' : String(value);
                    // Escape quotes and wrap in quotes to handle commas in data
                    const escapedValue = stringValue.replace(/"/g, '""');
                    return `"${escapedValue}"`;
                });
                csvRows.push(values.join(','));
            }

            const csvString = csvRows.join('\n');
            const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', `trade_journal_export_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

        } catch (error) {
            console.error('Error exporting data:', error);
            alert("Failed to export data. Please try again later.");
        }
    };

    const handleChangePassword = async () => {
        if (!localPasswordForm.currentPassword || !localPasswordForm.newPassword) {
            alert("Please provide both current and new passwords.");
            return;
        }

        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const token = user ? user.token : '';

            const response = await axios.put('http://localhost:5000/api/users/change-password', localPasswordForm, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                alert("Password updated successfully!");
                setLocalPasswordForm({ currentPassword: '', newPassword: '' });
            } else {
                alert(response.data.message || "Failed to update password.");
            }
        } catch (error) {
            console.error('Error changing password:', error);
            alert(error.response?.data?.message || "Failed to update password.");
        }
    };

    return (
        <div className="max-w-5xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Header */}
            <div>
                <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Settings</h2>
                <p className="text-slate-500 text-[15px]">Customize your trading journal</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Left Column - Main Options */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Trade Options Card */}
                    <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] overflow-hidden shadow-2xl">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#10b981]/10 rounded-2xl flex items-center justify-center border border-[#10b981]/10">
                                    <LayoutList className="text-[#10b981]" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white">Trade Options</h3>
                                    <p className="text-slate-500 text-sm">Manage dropdown options for trade forms</p>
                                </div>
                            </div>
                            <button
                                onClick={handleResetAll}
                                className="flex items-center gap-2 px-4 py-2 bg-[#1c2128] border border-white/5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:border-white/10 transition-all"
                            >
                                <RotateCcw size={16} />
                                Reset All
                            </button>
                        </div>

                        <div className="p-8 space-y-10">
                            <TagSection
                                title="Setups / Strategies"
                                description="Trading setups and strategies for your trades"
                                category="setups"
                                tags={options.setups}
                                handleAddTag={handleAddTag}
                                handleRemoveTag={handleRemoveTag}
                            />

                            <div className="h-px bg-white/5" />

                            <TagSection
                                title="News Events"
                                description="Economic events and news that affect your trades"
                                category="newsEvents"
                                tags={options.newsEvents}
                                handleAddTag={handleAddTag}
                                handleRemoveTag={handleRemoveTag}
                            />

                            <div className="h-px bg-white/5" />

                            <TagSection
                                title="Trading Sessions"
                                description="Market sessions for your trades"
                                category="sessions"
                                tags={options.sessions}
                                handleAddTag={handleAddTag}
                                handleRemoveTag={handleRemoveTag}
                            />

                            <div className="h-px bg-white/5" />

                            <TagSection
                                title="Market Conditions"
                                description="Market conditions when you take trades"
                                category="marketConditions"
                                tags={options.marketConditions}
                                handleAddTag={handleAddTag}
                                handleRemoveTag={handleRemoveTag}
                            />

                            <div className="h-px bg-white/5" />

                            <TagSection
                                title="Common Mistakes"
                                description="Trading mistakes to track and avoid"
                                category="mistakes"
                                tags={options.mistakes}
                                handleAddTag={handleAddTag}
                                handleRemoveTag={handleRemoveTag}
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column - Preferences & Security */}
                <div className="space-y-8">
                    {/* Security Card */}
                    <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-white/5 flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center border border-[#3b82f6]/10">
                                <Lock className="text-[#3b82f6]" size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Security</h3>
                                <p className="text-slate-500 text-xs italic">Manage your account access</p>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">Current Password</label>
                                    <div className="relative">
                                        <input
                                            type={showCurrentPassword ? "text" : "password"}
                                            value={localPasswordForm.currentPassword}
                                            onChange={(e) => setLocalPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                                            className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#10b981]/50 transition-all font-medium"
                                            placeholder="Enter current password"
                                        />
                                        <button
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                                        >
                                            {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">New Password</label>
                                    <div className="relative">
                                        <input
                                            type={showNewPassword ? "text" : "password"}
                                            value={localPasswordForm.newPassword}
                                            onChange={(e) => setLocalPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                                            className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#10b981]/50 transition-all font-medium"
                                            placeholder="Enter new password"
                                        />
                                        <button
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                                        >
                                            {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleChangePassword}
                                className="w-full py-3 bg-[#10b981] text-[#0a0c10] rounded-xl text-sm font-bold hover:bg-[#059669] transition-all shadow-lg"
                            >
                                Update Security
                            </button>
                        </div>
                    </div>

                    {/* Preferences Card */}
                    <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-white/5 flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#f59e0b]/10 rounded-xl flex items-center justify-center border border-[#f59e0b]/10">
                                <Bell className="text-[#f59e0b]" size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-white">Preferences</h3>
                                <p className="text-slate-500 text-xs">App alerts and notifications</p>
                            </div>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-300">Email Updates</span>
                                <button
                                    onClick={() => setSettings(prev => ({ ...prev, emailNotifications: !prev.emailNotifications }))}
                                    className={`w-10 h-5 rounded-full transition-all relative ${settings.emailNotifications ? 'bg-[#10b981]' : 'bg-slate-800'}`}
                                >
                                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.emailNotifications ? 'left-6' : 'left-1'}`} />
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-300">App Alerts</span>
                                <button
                                    onClick={() => setSettings(prev => ({ ...prev, toastAlerts: !prev.toastAlerts }))}
                                    className={`w-10 h-5 rounded-full transition-all relative ${settings.toastAlerts ? 'bg-[#10b981]' : 'bg-slate-800'}`}
                                >
                                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.toastAlerts ? 'left-6' : 'left-1'}`} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Data Management Card */}
                    <div className="bg-[#0d0f14] border border-white/5 rounded-[24px] overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-white/5 flex items-center gap-4">
                            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                                <Database className="text-slate-400" size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Data</h3>
                                <p className="text-slate-500 text-xs italic">Export or wipe journal</p>
                            </div>
                        </div>
                        <div className="p-4 space-y-2">
                            <button
                                onClick={handleExportData}
                                className="w-full group flex items-center justify-between p-3 bg-[#1c2128]/30 border border-white/5 rounded-xl hover:bg-[#1c2128]/50 transition-all text-xs"
                            >
                                <div className="flex items-center gap-3">
                                    <Download size={16} className="text-slate-500" />
                                    <span className="text-slate-300 font-medium">Export CSV</span>
                                </div>
                                <ChevronRight size={14} className="text-slate-700" />
                            </button>
                            <button
                                onClick={handleWipeData}
                                className="w-full group flex items-center justify-between p-3 bg-red-500/5 border border-red-500/10 rounded-xl hover:bg-red-500/10 transition-all text-xs"
                            >
                                <div className="flex items-center gap-3">
                                    <Trash2 size={16} className="text-red-500/60" />
                                    <span className="text-red-400 font-medium whitespace-nowrap">Wipe All Data</span>
                                </div>
                                <ChevronRight size={14} className="text-red-500/20" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsView;
