import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { importTrades, reset as resetTrade } from "../slices/tradeSlice";
import {
    X,
    Upload,
    ImageIcon,
    Loader2,
    CheckCircle2,
    AlertCircle,
    ChevronRight,
    Search
} from "lucide-react";

const ImportTrade = ({ isOpen, onClose }) => {
    const dispatch = useDispatch();
    const fileInputRef = useRef(null);
    const { user } = useSelector((state) => state.auth);
    const { isLoading, isError, isSuccess, message } = useSelector((state) => state.trade);

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [importResult, setImportResult] = useState(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setImportResult(null);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setImportResult(null);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleImport = () => {
        if (!selectedFile) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            dispatch(importTrades({
                imageBase64: reader.result,
                userId: user.id
            })).then((action) => {
                if (action.payload && action.payload.success) {
                    setImportResult(action.payload);
                }
            });
        };
        reader.readAsDataURL(selectedFile);
    };

    const resetSelection = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setImportResult(null);
        dispatch(resetTrade());
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <div className="bg-[#12141c] border border-white/5 rounded-[16px] w-full max-w-[600px] shadow-2xl relative flex flex-col font-sans">
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-5 border-b border-white/5">
                    <div>
                        <h2 className="text-white text-[18px] font-semibold">Import Trades</h2>
                        <p className="text-slate-500 text-[12px] mt-0.5">Extract trade history from your screenshots</p>
                    </div>
                    <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-8">
                    {isSuccess && importResult ? (
                        <div className="text-center py-6">
                            <div className="flex justify-center mb-4">
                                <div className="w-16 h-16 bg-[#10b981]/10 rounded-full flex items-center justify-center border border-[#10b981]/20">
                                    <CheckCircle2 size={32} className="text-[#10b981]" />
                                </div>
                            </div>
                            <h3 className="text-white text-lg font-semibold mb-2">Import Successful!</h3>
                            <p className="text-slate-400 text-sm mb-8">
                                {importResult.message}
                            </p>
                            <div className="flex justify-center gap-3">
                                <button
                                    onClick={resetSelection}
                                    className="bg-[#1c2128] hover:bg-[#242931] text-white px-6 py-2.5 rounded-[8px] text-sm font-medium border border-white/5 transition-all"
                                >
                                    Import More
                                </button>
                                <button
                                    onClick={onClose}
                                    className="bg-[#10b981] hover:bg-[#059669] text-[#0a0c10] px-6 py-2.5 rounded-[8px] text-sm font-bold shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                                >
                                    Go to Dashboard
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            {!previewUrl ? (
                                <div
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                    onClick={() => fileInputRef.current.click()}
                                    className="border-2 border-dashed border-white/5 bg-[#1c2128]/30 rounded-[12px] py-16 flex flex-col items-center justify-center cursor-pointer hover:bg-[#1c2128]/50 hover:border-[#10b981]/30 transition-all group"
                                >
                                    <div className="w-14 h-14 bg-[#10b981]/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <Upload size={24} className="text-[#10b981]" />
                                    </div>
                                    <p className="text-white font-medium mb-1 text-[15px]">Drop your screenshot here</p>
                                    <p className="text-slate-500 text-sm">or click to browse files</p>
                                    <p className="text-slate-600 text-[11px] mt-6">Supports PNG, JPG (Max 5MB)</p>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileSelect}
                                        accept="image/*"
                                        className="hidden"
                                    />
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {/* Preview Card */}
                                    <div className="relative bg-[#1c2128] rounded-[12px] border border-white/5 overflow-hidden group">
                                        <img
                                            src={previewUrl}
                                            alt="Preview"
                                            className="w-full h-48 object-contain bg-black/20"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <button
                                                onClick={resetSelection}
                                                className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-[8px] text-xs font-semibold backdrop-blur-md border border-red-500/20"
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    </div>

                                    {isError && (
                                        <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-[8px] text-red-400">
                                            <AlertCircle size={18} />
                                            <span className="text-sm font-medium">{message}</span>
                                        </div>
                                    )}

                                    <div className="flex flex-col gap-3 pt-2">
                                        <button
                                            onClick={handleImport}
                                            disabled={isLoading}
                                            className="w-full bg-[#10b981] hover:bg-[#059669] text-[#0a0c10] py-3.5 rounded-[10px] text-[15px] font-bold shadow-[0_0_25px_rgba(16,185,129,0.25)] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                        >
                                            {isLoading ? (
                                                <>
                                                    <Loader2 size={20} className="animate-spin" />
                                                    Processing Image...
                                                </>
                                            ) : (
                                                <>
                                                    Extract & Add Trades
                                                    <ChevronRight size={18} />
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={resetSelection}
                                            disabled={isLoading}
                                            className="w-full py-2.5 text-slate-500 hover:text-white text-sm transition-colors"
                                        >
                                            Select a different file
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Footer Info */}
                <div className="px-8 py-5 bg-[#1c2128]/30 border-t border-white/5 rounded-b-[16px]">
                    <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                        <ImageIcon size={12} />
                        <span>Best for MetaTrader, TradingView, or Broker History screenshots</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImportTrade;
