import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTrade, reset as resetTrade } from "../slices/tradeSlice";
import { getAccounts } from "../../Accounts/slices/accountSlice";
import ImportTrade from "./ImportTrade";
import {
    X,
    User,
    TrendingUp,
    ChevronDown,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Search,
    Image as ImageIcon,
    Clock,
    FileText,
    Building2,
    Check
} from "lucide-react";

const AddTrade = ({ isOpen, onClose }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { isSuccess, isError, message } = useSelector((state) => state.trade);
    const { accounts } = useSelector((state) => state.account);

    const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
    const [selectedAccounts, setSelectedAccounts] = useState([]);
    const accountDropdownRef = useRef(null);

    const [isImportOpen, setIsImportOpen] = useState(false);
    const [customSymbol, setCustomSymbol] = useState('');
    const [showCustomSymbol, setShowCustomSymbol] = useState(false);
    const [storedSymbols, setStoredSymbols] = useState(() => {
        const saved = localStorage.getItem('userSymbols');
        return saved ? JSON.parse(saved) : ['EURUSD', 'GBPUSD', 'BTCUSD', 'XAUUSD'];
    });

    const handleAddCustomSymbol = () => {
        if (customSymbol.trim()) {
            const sym = customSymbol.toUpperCase().trim();
            if (!storedSymbols.includes(sym)) {
                const newSymbols = [...storedSymbols, sym];
                setStoredSymbols(newSymbols);
                localStorage.setItem('userSymbols', JSON.stringify(newSymbols));
            }
            setFormData(prev => ({ ...prev, symbol: sym }));
            setCustomSymbol('');
            setShowCustomSymbol(false);
        }
    };

    const [formData, setFormData] = useState({
        symbol: '',
        side: 'BUY',
        quantity: '0.1',
        openDate: '',
        closeDate: '',
        entryPrice: '',
        exitPrice: '',
        stopLoss: '',
        takeProfit: '',
        pnl: '',
        riskReward: '',
        status: 'OPEN',
        account: '',
        strategy: '',
        session: '',
        marketCondition: '',
        newsEvents: '',
        keyLesson: '',
        notes: '',
    });

    const [selectedMistakes, setSelectedMistakes] = useState([]);
    const [selectedRules, setSelectedRules] = useState([]);
    const [uploadedImages, setUploadedImages] = useState([]);
    const [customMistakeInput, setCustomMistakeInput] = useState(false);
    const [newMistakeName, setNewMistakeName] = useState('');
    const [showCustomSymbolInput, setShowCustomSymbolInput] = useState(false);
    const [newSymbolName, setNewSymbolName] = useState('');

    const [mistakesList, setMistakesList] = useState([
        "FOMO", "Early Entry", "Late Entry", "Early Exit",
        "Moved Stop Loss", "Wrong Position Size", "Revenge Trade",
        "Overtrading", "No Stop Loss"
    ]);

    const commonRules = [
        "Wait for confirmation before entry",
        "Always set stop loss before entry",
        "No trading during high-impact news",
        "Never risk more than 1% per trade",
        "Stick to my trading plan",
        "Review trades weekly"
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const toggleSide = (side) => {
        setFormData(prev => ({ ...prev, side }));
    };

    const toggleMistake = (mistake) => {
        setSelectedMistakes(prev =>
            prev.includes(mistake)
                ? prev.filter(m => m !== mistake)
                : [...prev, mistake]
        );
    };

    const addNewMistake = (e) => {
        e.preventDefault();
        if (newMistakeName.trim() && !mistakesList.includes(newMistakeName.trim())) {
            setMistakesList(prev => [...prev, newMistakeName.trim()]);
            setSelectedMistakes(prev => [...prev, newMistakeName.trim()]);
            setNewMistakeName('');
            setCustomMistakeInput(false);
        }
    };

    const addNewSymbol = (e) => {
        e.preventDefault();
        if (newSymbolName.trim()) {
            const sym = newSymbolName.toUpperCase().trim();
            if (!storedSymbols.includes(sym)) {
                const newSymbols = [...storedSymbols, sym];
                setStoredSymbols(newSymbols);
                localStorage.setItem('userSymbols', JSON.stringify(newSymbols));
            }
            setFormData(prev => ({ ...prev, symbol: sym }));
            setNewSymbolName('');
            setShowCustomSymbolInput(false);
        }
    };

    const toggleRule = (rule) => {
        setSelectedRules(prev =>
            prev.includes(rule)
                ? prev.filter(r => r !== rule)
                : [...prev, rule]
        );
    };

    const toggleAccount = (accountId) => {
        setSelectedAccounts(prev =>
            prev.includes(accountId)
                ? prev.filter(id => id !== accountId)
                : [...prev, accountId]
        );
    };

    const selectAllAccounts = () => {
        setSelectedAccounts(accounts.map(a => a.AccountId));
    };

    const clearAccounts = () => {
        setSelectedAccounts([]);
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUploadedImages(prev => [...prev, {
                    id: Date.now() + Math.random(),
                    url: URL.createObjectURL(file),
                    base64Data: reader.result,
                    name: file.name
                }]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (id) => {
        setUploadedImages(prev => prev.filter(img => img.id !== id));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const tradeData = {
            ...formData,
            user: user.id,
            quantity: Number(formData.quantity),
            entryPrice: formData.entryPrice ? Number(formData.entryPrice) : null,
            exitPrice: formData.exitPrice ? Number(formData.exitPrice) : null,
            stopLoss: formData.stopLoss ? Number(formData.stopLoss) : null,
            takeProfit: formData.takeProfit ? Number(formData.takeProfit) : null,
            pnl: formData.pnl ? Number(formData.pnl) : 0,
            status: formData.status === 'OPEN' ? 'OPEN' : 'CLOSED',
            account: formData.account,
            riskReward: formData.riskReward,
            // Map frontend fields to backend schema
            setupType: formData.strategy,
            tradingSession: formData.session,
            mistakes: selectedMistakes,
            lessons: formData.keyLesson ? [formData.keyLesson] : [],
            newsEvents: formData.newsEvents ? [formData.newsEvents] : [],
            brokenRules: selectedRules,
            accounts: selectedAccounts,
            images: uploadedImages.map(img => ({
                id: img.id,
                url: img.url,
                base64Data: img.base64Data,
                description: img.name
            }))
        };
        dispatch(addTrade(tradeData));
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (accountDropdownRef.current && !accountDropdownRef.current.contains(event.target)) {
                setIsAccountDropdownOpen(false);
            }
        };

        if (isAccountDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isAccountDropdownOpen]);

    useEffect(() => {
        if (user?.id) {
            dispatch(getAccounts(user.id));
        }
    }, [user, dispatch]);

    useEffect(() => {
        if (isSuccess) {
            onClose();
            dispatch(resetTrade());
            setFormData({
                symbol: '',
                side: 'BUY',
                quantity: '0.1',
                openDate: '',
                closeDate: '',
                entryPrice: '',
                exitPrice: '',
                stopLoss: '',
                takeProfit: '',
                pnl: '',
                riskReward: '',
                status: 'OPEN',
                account: '',
                strategy: '',
                session: '',
                marketCondition: '',
                newsEvents: '',
                keyLesson: '',
                notes: '',
            });
            setSelectedMistakes([]);
            setSelectedRules([]);
            setSelectedAccounts([]);
            setUploadedImages([]);
        }
    }, [isSuccess, dispatch, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-center bg-black/70 backdrop-blur-sm overflow-y-auto py-10">
            <div className="bg-[#0f111a] border border-white/5 rounded-[16px] w-full max-w-[850px] shadow-2xl relative flex flex-col font-sans h-fit">
                {/* Header */}
                <div className="flex justify-between items-center px-8 py-6 border-b border-white/5">
                    <h2 className="text-white text-[20px] font-bold tracking-tight">Add New Trade</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                        <X size={22} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-10">
                    {/* Basic Info & Side Toggle */}
                    <div className="space-y-6">
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => toggleSide('BUY')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[12px] text-[15px] font-bold transition-all border ${formData.side === 'BUY'
                                    ? 'bg-[#10b981] border-[#10b981] text-[#0a0c10] shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                                    : 'bg-[#1c2128] border-white/5 text-slate-400 hover:bg-[#242931]'
                                    }`}
                            >
                                <ArrowUpRight size={18} strokeWidth={2.5} />
                                Long
                            </button>
                            <button
                                type="button"
                                onClick={() => toggleSide('SELL')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[12px] text-[15px] font-bold transition-all border ${formData.side === 'SELL'
                                    ? 'bg-[#ef4444] border-[#ef4444] text-[#0a0c10] shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                                    : 'bg-[#1c2128] border-white/5 text-slate-400 hover:bg-[#242931]'
                                    }`}
                            >
                                <ArrowDownRight size={18} strokeWidth={2.5} />
                                Short
                            </button>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Symbol</label>
                                <div className="relative">
                                    <select
                                        name="symbol"
                                        value={formData.symbol}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 appearance-none text-[14px]"
                                    >
                                        <option value="">Select...</option>
                                        {storedSymbols.map(sym => <option key={sym} value={sym}>{sym}</option>)}
                                    </select>
                                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                                {!showCustomSymbolInput ? (
                                    <button
                                        type="button"
                                        onClick={() => setShowCustomSymbolInput(true)}
                                        className="text-[11px] text-[#10b981] mt-1 hover:underline"
                                    >
                                        + Add custom symbol
                                    </button>
                                ) : (
                                    <div className="flex gap-2 mt-2">
                                        <input
                                            type="text"
                                            value={newSymbolName}
                                            onChange={(e) => setNewSymbolName(e.target.value)}
                                            placeholder="Symbol..."
                                            className="w-full bg-[#1c2128] border border-white/5 rounded-[6px] px-2 py-1 text-[12px] text-white focus:outline-none"
                                        />
                                        <button type="button" onClick={addNewSymbol} className="text-[#10b981] text-[12px]">Add</button>
                                        <button type="button" onClick={() => setShowCustomSymbolInput(false)} className="text-slate-500 text-[12px]">X</button>
                                    </div>
                                )}
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-slate-400">
                                    <Building2 size={16} />
                                    <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Account</label>
                                </div>
                                <div className="relative" ref={accountDropdownRef}>
                                    <div
                                        onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                                        className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 flex items-center justify-between cursor-pointer hover:border-[#10b981]/30 transition-all shadow-lg"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Building2 size={16} className="text-slate-500" />
                                            <span className={`text-[14px] ${selectedAccounts.length > 0 ? 'text-white' : 'text-slate-500'}`}>
                                                {selectedAccounts.length > 0
                                                    ? `${selectedAccounts.length} Account${selectedAccounts.length > 1 ? 's' : ''} Selected`
                                                    : 'Select accounts...'}
                                            </span>
                                        </div>
                                        <ChevronDown size={14} className={`text-slate-500 transition-transform ${isAccountDropdownOpen ? 'rotate-180' : ''}`} />
                                    </div>

                                    {isAccountDropdownOpen && (
                                        <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-[#0f111a] border border-white/10 rounded-[12px] shadow-2xl z-[60] overflow-hidden">
                                            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 text-[11px] font-medium uppercase tracking-wider">
                                                <button type="button" onClick={selectAllAccounts} className="text-[#10b981] hover:underline">Select All</button>
                                                <span className="text-slate-700">•</span>
                                                <button type="button" onClick={clearAccounts} className="text-slate-500 hover:text-white transition-colors">Clear</button>
                                            </div>
                                            <div className="max-h-[250px] overflow-y-auto custom-scrollbar">
                                                {accounts.length > 0 ? (
                                                    accounts.map(account => (
                                                        <div
                                                            key={account.AccountId}
                                                            onClick={() => toggleAccount(account.AccountId)}
                                                            className="flex items-center gap-4 px-4 py-4 hover:bg-white/5 cursor-pointer group transition-colors"
                                                        >
                                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${selectedAccounts.includes(account.AccountId)
                                                                ? 'bg-[#10b981] border-[#10b981]'
                                                                : 'border-slate-700 group-hover:border-slate-500'
                                                                }`}>
                                                                {selectedAccounts.includes(account.AccountId) && <Check size={12} className="text-[#0a0c10]" strokeWidth={3} />}
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-2">
                                                                    <Building2 size={14} className="text-slate-400" />
                                                                    <span className="text-white text-[14px] font-medium">{account.AccountName}</span>
                                                                    {account.Status === 'Active' && (
                                                                        <span className="px-1.5 py-0.5 rounded-[4px] bg-[#10b981]/10 text-[#10b981] text-[9px] font-bold uppercase">Active</span>
                                                                    )}
                                                                </div>
                                                                <p className="text-slate-500 text-[11px] mt-1">{account.Broker} • {account.AccountType || 'Trading Account'}</p>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="px-4 py-6 text-center text-slate-500 text-[13px]">
                                                        No accounts found. Use the accounts dashboard to add one.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Size (lots)</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    value={formData.quantity}
                                    onChange={handleInputChange}
                                    placeholder="0.1"
                                    step="0.01"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Outcome</label>
                                <div className="relative">
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 appearance-none text-[14px]"
                                    >
                                        <option value="OPEN">OPEN</option>
                                        <option value="TP">TP</option>
                                        <option value="SL">SL</option>
                                        <option value="BE">BE</option>
                                    </select>
                                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Entry Price</label>
                                <input
                                    type="number"
                                    name="entryPrice"
                                    value={formData.entryPrice}
                                    onChange={handleInputChange}
                                    placeholder="0.00"
                                    step="any"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Exit Price</label>
                                <input
                                    type="number"
                                    name="exitPrice"
                                    value={formData.exitPrice}
                                    onChange={handleInputChange}
                                    placeholder="0.00"
                                    step="any"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Net PnL ($)</label>
                                <input
                                    type="number"
                                    name="pnl"
                                    value={formData.pnl}
                                    onChange={handleInputChange}
                                    placeholder="0.00"
                                    step="any"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Risk Reward</label>
                                <input
                                    type="text"
                                    name="riskReward"
                                    value={formData.riskReward}
                                    onChange={handleInputChange}
                                    placeholder="1:2"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Entry Date & Time</label>
                                <div className="relative">
                                    <input
                                        type="datetime-local"
                                        name="openDate"
                                        value={formData.openDate}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 text-[14px] [color-scheme:dark]"
                                    />
                                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Exit Date & Time</label>
                                <div className="relative">
                                    <input
                                        type="datetime-local"
                                        name="closeDate"
                                        value={formData.closeDate}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 text-[14px] [color-scheme:dark]"
                                    />
                                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Stop Loss</label>
                                <input
                                    type="number"
                                    name="stopLoss"
                                    value={formData.stopLoss}
                                    onChange={handleInputChange}
                                    placeholder="0.00"
                                    step="any"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-400 text-[12px] font-semibold uppercase tracking-wider">Take Profit</label>
                                <input
                                    type="number"
                                    name="takeProfit"
                                    value={formData.takeProfit}
                                    onChange={handleInputChange}
                                    placeholder="0.00"
                                    step="any"
                                    className="w-full bg-[#1c2128] border border-white/5 rounded-[10px] px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981]/50 text-[14px]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Trade Context Section */}
                    <div className="space-y-6 pt-4">
                        <div className="flex items-center gap-2 text-slate-400 border-b border-white/5 pb-2">
                            <Clock size={16} />
                            <h3 className="text-[13px] font-bold uppercase tracking-widest">Trade Context</h3>
                        </div>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <label className="text-slate-500 text-[11px] font-medium uppercase">Strategy / Setup</label>
                                <div className="relative">
                                    <select
                                        name="strategy"
                                        value={formData.strategy}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128]/50 border border-white/5 rounded-[10px] px-4 py-2.5 text-white text-[13px] focus:outline-none appearance-none"
                                    >
                                        <option value="">Select...</option>
                                        <option value="Trend Continuation">Trend Continuation</option>
                                        <option value="Reversal">Reversal</option>
                                        <option value="Breakout">Breakout</option>
                                    </select>
                                    <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-500 text-[11px] font-medium uppercase">Session</label>
                                <div className="relative">
                                    <select
                                        name="session"
                                        value={formData.session}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128]/50 border border-white/5 rounded-[10px] px-4 py-2.5 text-white text-[13px] focus:outline-none appearance-none"
                                    >
                                        <option value="">Select...</option>
                                        <option value="London">London</option>
                                        <option value="New York">New York</option>
                                        <option value="Asia">Asia</option>
                                    </select>
                                    <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-500 text-[11px] font-medium uppercase">Market Condition</label>
                                <div className="relative">
                                    <select
                                        name="marketCondition"
                                        value={formData.marketCondition}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#1c2128]/50 border border-white/5 rounded-[10px] px-4 py-2.5 text-white text-[13px] focus:outline-none appearance-none"
                                    >
                                        <option value="">Select...</option>
                                        <option value="Trending">Trending</option>
                                        <option value="Ranging">Ranging</option>
                                        <option value="Volatile">Volatile</option>
                                    </select>
                                    <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Analysis Section */}
                    <div className="space-y-6 pt-4">
                        <div className="flex items-center gap-2 text-slate-400 border-b border-white/5 pb-2">
                            <TrendingUp size={16} />
                            <h3 className="text-[13px] font-bold uppercase tracking-widest">Analysis</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-slate-500 text-[11px] font-medium uppercase">News / Events</label>
                                <input
                                    type="text"
                                    name="newsEvents"
                                    value={formData.newsEvents}
                                    onChange={handleInputChange}
                                    placeholder="Type to search or add new..."
                                    className="w-full bg-[#1c2128]/50 border border-white/5 rounded-[10px] px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none text-[13px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-slate-500 text-[11px] font-medium uppercase">🔑 Key Lesson</label>
                                <input
                                    type="text"
                                    name="keyLesson"
                                    value={formData.keyLesson}
                                    onChange={handleInputChange}
                                    placeholder="What did you learn from this trade?"
                                    className="w-full bg-[#1c2128]/50 border border-white/5 rounded-[10px] px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none text-[13px]"
                                />
                            </div>
                        </div>

                        {/* Mistakes Tags */}
                        <div className="space-y-4">
                            <label className="text-slate-500 text-[11px] font-medium uppercase">Mistakes</label>
                            <div className="flex flex-wrap gap-2">
                                {mistakesList.map(mistake => (
                                    <button
                                        key={mistake}
                                        type="button"
                                        onClick={() => toggleMistake(mistake)}
                                        className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-all ${selectedMistakes.includes(mistake)
                                            ? 'bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30'
                                            : 'bg-[#1c2128] text-slate-400 border border-white/5 hover:bg-white/5'
                                            }`}
                                    >
                                        {mistake}
                                    </button>
                                ))}
                            </div>

                            {!customMistakeInput ? (
                                <button
                                    type="button"
                                    onClick={() => setCustomMistakeInput(true)}
                                    className="text-[#10b981] text-[12px] font-semibold hover:underline flex items-center gap-1"
                                >
                                    + Add New Mistake
                                </button>
                            ) : (
                                <div className="flex gap-2 items-center">
                                    <input
                                        type="text"
                                        value={newMistakeName}
                                        onChange={(e) => setNewMistakeName(e.target.value)}
                                        placeholder="Enter mistake..."
                                        className="bg-[#1c2128] border border-white/5 rounded-[8px] px-3 py-1 text-[12px] text-white focus:outline-none"
                                    />
                                    <button type="button" onClick={addNewMistake} className="text-[#10b981] text-[12px] font-bold">Save</button>
                                    <button type="button" onClick={() => setCustomMistakeInput(false)} className="text-slate-500 text-[12px]">Cancel</button>
                                </div>
                            )}
                        </div>

                        {/* Broken Rules Checklist */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                <label className="text-slate-500 text-[11px] font-medium uppercase">Broken Rules</label>
                            </div>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                                {commonRules.map(rule => (
                                    <div
                                        key={rule}
                                        onClick={() => toggleRule(rule)}
                                        className={`flex items-start gap-3 cursor-pointer group p-2 rounded-[8px] transition-all ${selectedRules.includes(rule) ? 'bg-red-500/5' : 'hover:bg-white/5'
                                            }`}
                                    >
                                        <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-all ${selectedRules.includes(rule)
                                            ? 'bg-red-500 border-red-500'
                                            : 'border-slate-700 group-hover:border-slate-500'
                                            }`}>
                                            {selectedRules.includes(rule) && <X size={10} className="text-white" />}
                                        </div>
                                        <span className={`text-[13px] transition-colors ${selectedRules.includes(rule) ? 'text-red-400 font-medium' : 'text-slate-500 group-hover:text-slate-400'
                                            }`}>{rule}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Trade Notes */}
                    <div className="space-y-4 pt-4">
                        <div className="flex items-center gap-2 text-slate-400 border-b border-white/5 pb-2">
                            <FileText size={16} />
                            <h3 className="text-[13px] font-bold uppercase tracking-widest">Trade Notes</h3>
                        </div>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            placeholder="Add any additional notes about this trade..."
                            className="w-full bg-[#1c2128]/50 border border-white/5 rounded-[12px] p-4 text-[13px] text-white focus:outline-none min-h-[120px] resize-none"
                        ></textarea>
                    </div>

                    {/* Visual Evidence Section */}
                    <div className="space-y-4 pt-4">
                        <div className="flex items-center gap-2 text-slate-400 border-b border-white/5 pb-2">
                            <ImageIcon size={16} />
                            <h3 className="text-[13px] font-bold uppercase tracking-widest">Visual Evidence</h3>
                        </div>

                        <div className="space-y-4">
                            {/* Drag and Drop Zone */}
                            <label className="block">
                                <div className="border border-dashed border-white/10 bg-[#1c2128]/30 rounded-[12px] py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-[#1c2128]/50 transition-all border-spacing-4">
                                    <div className="w-12 h-12 bg-[#10b981]/10 rounded-full flex items-center justify-center mb-3">
                                        <ImageIcon size={20} className="text-[#10b981]" />
                                    </div>
                                    <p className="text-[14px] text-white font-medium">Drop images here or click to upload</p>
                                    <p className="text-slate-500 text-[11px] mt-1">Support multiple screenshots</p>
                                    <input type="file" onChange={handleImageUpload} className="hidden" multiple accept="image/*" />
                                </div>
                            </label>

                            {/* Image Previews */}
                            {uploadedImages.length > 0 && (
                                <div className="grid grid-cols-4 gap-4">
                                    {uploadedImages.map(img => (
                                        <div key={img.id} className="relative aspect-video rounded-lg overflow-hidden border border-white/10 group">
                                            <img src={img.url} alt="Proof" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(img.id)}
                                                    className="bg-red-500 text-white p-1.5 rounded-full hover:scale-110 transition-transform"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex justify-end gap-3 pt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-transparent hover:bg-white/5 text-slate-400 px-8 py-2.5 rounded-[10px] text-[14px] font-semibold transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-[#10b981] hover:bg-[#059669] text-[#0a0c10] px-10 py-2.5 rounded-[10px] text-[15px] font-bold shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all"
                        >
                            Add Trade
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTrade;
