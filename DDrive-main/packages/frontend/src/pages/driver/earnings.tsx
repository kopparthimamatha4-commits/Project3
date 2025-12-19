import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Wallet, TrendingUp, Calendar, ArrowRight, Download, CreditCard, Clock, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';

// Dummy Data
const EARNINGS_DATA = {
    today: 1450,
    weekly: 9800,
    monthly: 38500,
    lifetime: 212000,
    chart: [
        { day: 'Mon', amount: 1200 },
        { day: 'Tue', amount: 1450 },
        { day: 'Wed', amount: 1100 },
        { day: 'Thu', amount: 1800 },
        { day: 'Fri', amount: 2100 },
        { day: 'Sat', amount: 2400 },
        { day: 'Sun', amount: 1900 },
    ]
};

const WALLET_DATA = {
    balance: 3200,
    pending: 1200,
    lastPayout: "2024-12-05"
};

const PAYOUTS_DATA = [
    { id: 1, date: "2024-12-01", amount: 5000, status: "Completed", reference: "TXN12345" },
    { id: 2, date: "2024-11-24", amount: 4500, status: "Completed", reference: "TXN12340" },
    { id: 3, date: "2024-11-17", amount: 4800, status: "Failed", reference: "TXN12335" },
];

export default function DriverEarnings() {
    const [activeTab, setActiveTab] = useState<'today' | 'weekly' | 'monthly'>('weekly');
    const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Handle Payout Logic
    const handleRequestPayout = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setShowSuccess(true);
            setTimeout(() => {
                setShowSuccess(false);
                setIsPayoutModalOpen(false);
            }, 2000);
        }, 2000);
    };

    // Enhanced Chart Data for defined periods
    const GRAPH_DATA = {
        today: [
            { label: '8 AM', amount: 120 },
            { label: '10 AM', amount: 350 },
            { label: '12 PM', amount: 420 },
            { label: '2 PM', amount: 180 },
            { label: '4 PM', amount: 290 },
            { label: '6 PM', amount: 450 },
            { label: '8 PM', amount: 380 },
        ],
        weekly: [
            { label: 'Mon', amount: 1200 },
            { label: 'Tue', amount: 1450 },
            { label: 'Wed', amount: 1100 },
            { label: 'Thu', amount: 1800 },
            { label: 'Fri', amount: 2100 },
            { label: 'Sat', amount: 2400 },
            { label: 'Sun', amount: 1900 },
        ],
        monthly: [
            { label: 'Week 1', amount: 8500 },
            { label: 'Week 2', amount: 9200 },
            { label: 'Week 3', amount: 10500 },
            { label: 'Week 4', amount: 9800 },
        ]
    };

    // Custom CSS Bar Chart Component
    const EarningsChart = () => {
        const currentData = GRAPH_DATA[activeTab];
        const maxAmount = Math.max(...currentData.map(d => d.amount));

        return (
            <div className="h-48 flex items-end justify-between gap-2 mt-4">
                {currentData.map((data, idx) => {
                    const heightPercentage = maxAmount > 0 ? (data.amount / maxAmount) * 100 : 0;
                    return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                            <div className="relative w-full h-full flex items-end">
                                <div
                                    className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg relative overflow-hidden transition-all duration-500 ease-out group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30"
                                    style={{ height: `${heightPercentage}%` }}
                                >
                                    <div className="absolute inset-x-0 bottom-0 bg-emerald-500 opacity-80 h-full rounded-t-lg transform scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100"></div>
                                </div>
                                {/* Tooltip */}
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                                    ₹{data.amount}
                                </div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 whitespace-nowrap">{data.label}</span>
                        </div>
                    );
                })}
            </div>
        );
    };

    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500",
            Processing: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500",
            Failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-500"
        };
        return (
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${styles[status as keyof typeof styles]}`}>
                {status}
            </span>
        );
    };

    return (
        <DriverLayout>
            <div className="max-w-5xl mx-auto p-4 lg:p-8 space-y-6">

                {/* Header */}
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Earnings & Wallet</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                        Track your daily income, manage payouts, and view history.
                    </p>
                </div>

                {/* 1. Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Today */}
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-emerald-200 dark:hover:border-emerald-900 transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <TrendingUp size={20} />
                            </div>
                            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">+12% vs yest</span>
                        </div>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Today's Earnings</p>
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{EARNINGS_DATA.today}</h2>
                    </div>

                    {/* Weekly */}
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-blue-200 dark:hover:border-blue-900 transition-colors group">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Calendar size={20} />
                        </div>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">This Week</p>
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{EARNINGS_DATA.weekly}</h2>
                    </div>

                    {/* Monthly (Changed from Lifetime) */}
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-purple-200 dark:hover:border-purple-900 transition-colors group">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Wallet size={20} />
                        </div>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">This Month</p>
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{EARNINGS_DATA.monthly.toLocaleString()}</h2>
                    </div>
                </div>

                {/* Maintenance & Insight Paragraph */}
                <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-4 rounded-xl flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center shrink-0">
                        <AlertCircle size={18} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Earnings & Maintenance Insight</h3>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            To ensure consistent performance and earnings, we recommend setting aside a portion of your <strong>daily, weekly, and monthly income</strong> for vehicle <strong>maintenance</strong>. Regular upkeep not only extends your vehicle's life but also guarantees a smoother experience for your riders, leading to better ratings and higher tier incentives.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* 2. Earnings Chart Section */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Earnings Overview</h3>
                            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                                {['today', 'weekly', 'monthly'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab as any)}
                                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all capitalize ${activeTab === tab
                                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <EarningsChart />
                    </div>

                    {/* 3. Wallet & Payout Card */}
                    <div className="bg-slate-900 dark:bg-black text-white p-6 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                            <CreditCard size={120} />
                        </div>

                        <div className="relative z-10">
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Available Balance</p>
                            <h2 className="text-4xl font-black mb-4">₹{WALLET_DATA.balance}</h2>

                            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 bg-white/10 p-3 rounded-xl border border-white/5 backdrop-blur-sm">
                                <Clock size={14} className="text-yellow-400" />
                                <span>₹{WALLET_DATA.pending} pending clearance</span>
                            </div>
                        </div>

                        <div className="relative z-10 mt-8 space-y-3">
                            <ShineButton
                                text="REQUEST PAYOUT"
                                onClick={() => setIsPayoutModalOpen(true)}
                                disabled={WALLET_DATA.balance < 500}
                                bgColor="bg-emerald-500"
                                className="w-full text-base font-bold border-0 hover:bg-emerald-600"
                            />
                            <p className="text-[10px] text-center text-slate-500">
                                Min payout: ₹500 • Processed in 24h
                            </p>
                        </div>
                    </div>
                </div>

                {/* 4. Payout History */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Payouts</h3>
                        <Button variant="ghost" size="sm" className="text-xs hover:text-emerald-500">View All</Button>
                    </div>
                    <div>
                        {PAYOUTS_DATA.map((payout) => (
                            <div key={payout.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-50 dark:border-slate-800/50 last:border-0 group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-slate-100 dark:group-hover:bg-slate-700 transition-colors">
                                        <ArrowRight size={18} className="text-slate-400 -rotate-45" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Bank Transfer</p>
                                        <p className="text-xs text-slate-500 font-mono">Ref: {payout.reference}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-black text-slate-900 dark:text-white">₹{payout.amount}</p>
                                    <div className="flex items-center gap-2 justify-end mt-1">
                                        <p className="text-[10px] text-slate-400">{payout.date}</p>
                                        <StatusBadge status={payout.status} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Payout Confirmation Modal --- */}
                {isPayoutModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                            {/* Close Button or decorative */}
                            {!isProcessing && !showSuccess && (
                                <button
                                    onClick={() => setIsPayoutModalOpen(false)}
                                    className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 hover:text-slate-900 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            )}

                            {showSuccess ? (
                                <div className="text-center py-8 animate-in zoom-in duration-300">
                                    <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Request Sent!</h3>
                                    <p className="text-sm text-slate-500 px-4">Your payout of <strong>₹{WALLET_DATA.balance}</strong> is being processed and will reflect in your bank account shortly.</p>
                                </div>
                            ) : isProcessing ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 border-4 border-slate-200 border-t-emerald-500 rounded-full animate-spin mx-auto mb-6"></div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Processing Request...</h3>
                                    <p className="text-xs text-slate-500 mt-2">Please wait, do not close this window.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="text-center mb-6">
                                        <h2 className="text-xl font-black text-slate-900 dark:text-white">Confirm Payout</h2>
                                        <p className="text-sm text-slate-500 mt-1">Withdraw funds to your linked bank account</p>
                                    </div>

                                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl mb-6 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs font-bold text-slate-400 uppercase">Amount</p>
                                            <p className="text-2xl font-black text-slate-900 dark:text-white">₹{WALLET_DATA.balance}</p>
                                        </div>
                                        <Wallet size={24} className="text-slate-300" />
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500">Bank Account</span>
                                            <span className="font-bold text-slate-900 dark:text-white">HDFC **** 8821</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500">Processing Fee</span>
                                            <span className="font-bold text-emerald-500">Free</span>
                                        </div>
                                    </div>

                                    <ShineButton
                                        text="CONFIRM WITHDRAWAL"
                                        onClick={handleRequestPayout}
                                        className="w-full h-12 rounded-xl font-bold tracking-normal"
                                        bgColor="bg-slate-900 dark:bg-white dark:text-slate-900"
                                    />
                                </>
                            )}
                        </div>
                    </div>
                )}

            </div>
        </DriverLayout>
    );
}
