import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addAccount } from "../slices/accountSlice";

const AddAccount = ({ isOpen, onClose }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { isLoading } = useSelector((state) => state.account);
    const [formData, setFormData] = useState({
        accountName: '',
        broker: '',
        accountType: 'Prop Challenge',
        status: 'Active',
        initialBalance: '',
        currentBalance: '',
        currency: 'USD',
        notes: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user || (!user.UserId && !user.id)) return;

        const accountData = {
            userId: user.UserId || user.id,
            ...formData,
            initialBalance: parseFloat(formData.initialBalance),
            currentBalance: formData.currentBalance ? parseFloat(formData.currentBalance) : parseFloat(formData.initialBalance)
        };

        dispatch(addAccount(accountData)).unwrap().then(() => {
            onClose();
            setFormData({
                accountName: '',
                broker: '',
                accountType: 'Prop Challenge',
                status: 'Active',
                initialBalance: '',
                currentBalance: '',
                currency: 'USD',
                notes: ''
            });
        });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-[#0d0f14] w-full max-w-2xl rounded-[32px] border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="flex items-center justify-between p-8 border-b border-white/5">
                    <div>
                        <h2 className="text-white text-xl font-bold tracking-tight">Add New Account</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-500 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Account Name</label>
                            <input
                                type="text"
                                placeholder="e.g., FTMO $100k Challenge"
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all"
                                value={formData.accountName}
                                onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Broker / Firm</label>
                            <input
                                type="text"
                                placeholder="e.g., FTMO, MyForexFunds"
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all"
                                value={formData.broker}
                                onChange={(e) => setFormData({ ...formData, broker: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Account Type</label>
                            <select
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all appearance-none"
                                value={formData.accountType}
                                onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                            >
                                <option>Prop Challenge</option>
                                <option>Personal</option>
                                <option>Demo</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Status</label>
                            <select
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all appearance-none"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option>Active</option>
                                <option>Archived</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Initial Balance</label>
                            <input
                                type="number"
                                placeholder="100000"
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all"
                                value={formData.initialBalance}
                                onChange={(e) => setFormData({ ...formData, initialBalance: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Current Balance</label>
                            <input
                                type="number"
                                placeholder="Optional"
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all"
                                value={formData.currentBalance}
                                onChange={(e) => setFormData({ ...formData, currentBalance: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Currency</label>
                            <select
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all appearance-none"
                                value={formData.currency}
                                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                            >
                                <option>USD</option>
                                <option>EUR</option>
                                <option>GBP</option>
                            </select>
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider pl-1">Notes (optional)</label>
                            <textarea
                                rows="3"
                                placeholder="Any additional notes about this account..."
                                className="w-full bg-[#1c2128] border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all resize-none"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            ></textarea>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 rounded-xl text-sm font-bold text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-8 py-3 bg-[#10b981] text-[#0a0c10] rounded-xl text-sm font-bold hover:bg-[#059669] transition-all shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isLoading && <Loader2 size={16} className="animate-spin" />}
                            {isLoading ? 'Creating...' : 'Add Account'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddAccount;
