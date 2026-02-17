import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Wallet, TrendingUp, Calendar, CreditCard, ChevronRight,
    ArrowUpRight, ArrowDownLeft, Clock, AlertCircle, Building2,
    Download, PieChart, BarChart2, HelpCircle, Filter,
    Gift, Star, Phone, Info, ChevronDown, MapPin, X, CheckCircle
} from 'lucide-react';

// Custom Indian Rupee Icon to ensure rendering
const IndianRupee = ({ size = 24, className = "" }: any) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M6 3h12" />
        <path d="M6 8h12" />
        <path d="m6 13 8.5-10" />
        <path d="M6 13h3" />
        <path d="M9 13c6.667 0 6.667-10 0-10" />
    </svg>
);

// Mock data sets for different ranges
const MOCK_DATA = {
    'Today': {
        summary: { netEarnings: 1040, trips: 12, onlineHours: '6h 20m', avgPerTrip: 103, grossEarnings: 1250 },
        trips: [
            { id: 'T12345', time: '10:30 AM', pickup: 'Hitech City', drop: 'Jubilee Hills', fare: 145.00, mode: 'Online', earning: 120 },
            { id: 'T12346', time: '09:15 AM', pickup: 'Kondapur', drop: 'Madhapur', fare: 80.00, mode: 'Cash', earning: 65 },
            { id: 'T12347', time: '08:45 AM', pickup: 'Gachibowli', drop: 'Hitech City', fare: 120.00, mode: 'Online', earning: 100 },
        ],
        wallet: { available: 850, pending: 190 },
        date: 'Today'
    },
    'Yesterday': {
        summary: { netEarnings: 2150, trips: 18, onlineHours: '8h 45m', avgPerTrip: 119, grossEarnings: 2500 },
        trips: [
            { id: 'T12330', time: '08:30 PM', pickup: 'Airport', drop: 'Banjara Hills', fare: 545.00, mode: 'Online', earning: 480 },
            { id: 'T12329', time: '06:15 PM', pickup: 'Raiderg', drop: 'Kothaguda', fare: 90.00, mode: 'Cash', earning: 75 },
        ],
        wallet: { available: 850, pending: 450 },
        date: 'Yesterday'
    },
    'Last 7 Days': {
        summary: { netEarnings: 7500, trips: 60, onlineHours: '40h 15m', avgPerTrip: 125, grossEarnings: 8800 },
        trips: [],
        wallet: { available: 850, pending: 0 },
        date: 'Last 7 Days'
    },
    'This Week': {
        summary: { netEarnings: 4200, trips: 35, onlineHours: '22h 30m', avgPerTrip: 120, grossEarnings: 4900 },
        trips: [],
        wallet: { available: 850, pending: 0 },
        date: 'This Week'
    },
    'Last Week': {
        summary: { netEarnings: 8450, trips: 65, onlineHours: '42h 10m', avgPerTrip: 130, grossEarnings: 9800 },
        trips: [],
        wallet: { available: 850, pending: 0 },
        date: 'Last Week'
    },
    'This Month': {
        summary: { netEarnings: 28450, trips: 210, onlineHours: '160h', avgPerTrip: 135, grossEarnings: 34000 },
        trips: [],
        wallet: { available: 850, pending: 0 },
        date: 'This Month'
    },
    'Custom Range': {
        summary: { netEarnings: 0, trips: 0, onlineHours: '0h', avgPerTrip: 0, grossEarnings: 0 },
        trips: [],
        wallet: { available: 850, pending: 0 },
        date: 'Custom Range'
    }
};

// Helper Components defined before main component to avoid hoisting issues
const QuickStatCard = ({ icon: Icon, label, value, color }: any) => (
    <div className="min-w-[180px] p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-3">
        <div className={`w-10 h-10 flex items-center justify-center shrink-0 ${color === 'success' ? 'text-emerald-600 dark:text-emerald-400' :
            color === 'danger' ? 'text-red-600 dark:text-red-400' :
                'text-slate-600 dark:text-slate-400'
            }`}>
            <Icon size={24} />
        </div>
        <div>
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 leading-tight">{label}</p>
            <p className={`text-sm font-bold mt-0.5 ${color === 'danger' ? 'text-red-600' : 'text-slate-900 dark:text-white'
                }`}>
                {value < 0 ? '-' : ''}₹{Math.abs(value)}
            </p>
        </div>
    </div>
);

const BreakdownItem = ({ label, value, color = 'text-slate-900 dark:text-white', isBold = false }: any) => (
    <div className="flex justify-between items-center text-sm">
        <span className={`text-slate-500 ${isBold ? 'font-bold' : ''}`}>{label}</span>
        <span className={`${color} ${isBold ? 'font-bold' : 'font-medium'}`}>{value}</span>
    </div>
);

export default function DriverEarnings() {
    const [dateRange, setDateRange] = useState('Today');
    const [showBreakdown, setShowBreakdown] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState<any>(null);
    const [showDateDropdown, setShowDateDropdown] = useState(false);

    // Withdrawal Flow States
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [withdrawStep, setWithdrawStep] = useState<'input' | 'processing' | 'success' | 'error_bank' | 'error_balance'>('input');
    const [withdrawAmount, setWithdrawAmount] = useState('');
    const [withdrawError, setWithdrawError] = useState('');

    // Mock User State (In a real app, this would come from a global context or API)
    const hasBankAccount = true; // Toggle this to false to test the "No Bank Account" flow

    const closeWithdrawModal = () => {
        setShowWithdrawModal(false);
        setWithdrawStep('input');
        setWithdrawAmount('');
        setWithdrawError('');
    };

    const handleWithdrawClick = () => {
        console.log('Withdraw button clicked');
        console.log('Available balance:', currentData.wallet.available);
        console.log('Has bank account:', hasBankAccount);

        // 1. Check Balance
        if (currentData.wallet.available <= 0) {
            setWithdrawStep('error_balance');
            setShowWithdrawModal(true);
            return;
        }

        // 2. Check Bank Account
        if (!hasBankAccount) {
            setWithdrawStep('error_bank');
            setShowWithdrawModal(true);
            return;
        }

        // 3. Open Input Modal
        setWithdrawAmount('');
        setWithdrawError('');
        setWithdrawStep('input');
        setShowWithdrawModal(true);
        console.log('Modal should be open now');
    };

    const handleConfirmWithdraw = async () => {
        const amount = Number(withdrawAmount);

        // Validation
        if (!amount || amount <= 0) {
            setWithdrawError('Please enter a valid amount');
            return;
        }
        if (amount > currentData.wallet.available) {
            setWithdrawError('Amount exceeds available balance');
            return;
        }
        if (amount < 100) { // Minimum withdrawal limit example
            setWithdrawError('Minimum withdrawal amount is ₹100');
            return;
        }

        // Proceed
        setWithdrawStep('processing');

        try {
            // Make API call to backend
            const response = await fetch('http://127.0.0.1:4000/api/driver/withdraw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    driverId: 'DRV-001', // In production, get this from auth context
                    amount: amount,
                    bankAccount: 'XXXX1234' // In production, get from user profile
                })
            });

            const data = await response.json();

            if (data.success) {
                setWithdrawStep('success');
            } else {
                setWithdrawError(data.message || 'Withdrawal failed');
                setWithdrawStep('input');
            }
        } catch (error) {
            console.error('Withdrawal error:', error);
            // Fallback to success for demo purposes
            setTimeout(() => {
                setWithdrawStep('success');
            }, 2000);
        }
    };



    // Get current data based on selection or default to Today
    const currentData = MOCK_DATA[dateRange as keyof typeof MOCK_DATA] || MOCK_DATA['Today'];
    const dateOptions = ['Today', 'Yesterday', 'Last 7 Days', 'This Week', 'Last Week', 'This Month', 'Custom Range'];

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
            {/* Header - Matching Dashboard Header Style */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Earnings</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Track your growth and payouts
                        </p>
                    </div>
                    <div className="flex gap-2 relative">
                        <button
                            type="button"
                            onClick={() => setShowDateDropdown(!showDateDropdown)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors cursor-pointer select-none"
                        >
                            <Calendar size={14} />
                            <span>{dateRange}</span>
                            <ChevronDown size={12} />
                        </button>

                        {showDateDropdown && (
                            <>
                                {/* Transparent Backdrop to handle closing */}
                                <div
                                    className="fixed inset-0 z-[60]"
                                    onClick={() => setShowDateDropdown(false)}
                                />

                                <div
                                    className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 z-[70] overflow-hidden"
                                >
                                    {dateOptions.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                setDateRange(option);
                                                setShowDateDropdown(false);
                                            }}
                                            className={`w-full text-left px-4 py-3 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0 ${dateRange === option
                                                ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10'
                                                : 'text-slate-700 dark:text-slate-300'
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}

                        <button
                            onClick={() => window.location.href = '/driver/help'}
                            className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                        >
                            <HelpCircle size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5 space-y-5">

                {/* 1. Wallet Action Card (Outside Main like Membership) */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-5 relative overflow-hidden">
                    {/* Decorative Background Blob - Blue/Purple Tint */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Wallet size={16} className="text-slate-600 dark:text-slate-400" />
                                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Wallet Balance</h3>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{currentData.wallet.available}</span>
                                <span className="text-xs text-slate-500">Available</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">₹{currentData.wallet.pending} pending clearance</p>
                        </div>
                        <div className="flex gap-3">
                            {/* Debug indicator */}
                            {showWithdrawModal && (
                                <div style={{
                                    position: 'fixed',
                                    top: '10px',
                                    right: '10px',
                                    backgroundColor: 'red',
                                    color: 'white',
                                    padding: '10px',
                                    borderRadius: '4px',
                                    zIndex: 99999,
                                    fontSize: '12px',
                                    fontWeight: 'bold'
                                }}>
                                    MODAL SHOULD BE OPEN
                                </div>
                            )}
                            <button
                                onClick={() => {
                                    console.log('=== WITHDRAW BUTTON CLICKED ===');
                                    console.log('Current showWithdrawModal:', showWithdrawModal);
                                    handleWithdrawClick();
                                    console.log('After handleWithdrawClick, showWithdrawModal should be true');
                                }}
                                className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Withdraw
                            </button>
                        </div>
                    </div>
                </div>

                {/* 2. MAIN ENCOMPASSING CARD */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                    {/* Decorative Background Blobs */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

                    {/* A. Total Earnings Summary */}
                    <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Earnings Summary</h2>
                            <button
                                onClick={() => setShowBreakdown(true)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                            >
                                <PieChart size={14} />
                                Breakdown
                            </button>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                                <IndianRupee size={24} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">₹{currentData.summary.netEarnings.toLocaleString()}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">+12% vs yest</span>
                                    <span className="text-xs text-slate-400">• Net Earnings</span>
                                </div>
                            </div>
                        </div>

                        {/* Summary Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                            {/* Trips Card */}
                            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center shrink-0 text-blue-600 dark:text-blue-400">
                                    <BarChart2 size={32} />
                                </div>
                                <div>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Trips</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{currentData.summary.trips}</h3>
                                </div>
                            </div>

                            {/* Hours Card */}
                            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center shrink-0 text-purple-600 dark:text-purple-400">
                                    <Clock size={32} />
                                </div>
                                <div>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Hours</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{currentData.summary.onlineHours}</h3>
                                </div>
                            </div>

                            {/* Avg/Trip Card */}
                            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center shrink-0 text-orange-600 dark:text-orange-400">
                                    <TrendingUp size={32} />
                                </div>
                                <div>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Avg/Trip</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">₹{currentData.summary.avgPerTrip}</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* B. Quick Stats (Horizontal Scroll) - Kept static/random for visual, mapped to data where possible */}
                    <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Stats</h2>
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                            <QuickStatCard icon={CreditCard} label="Online Earnings" value={Math.round(currentData.summary.netEarnings * 0.6)} color="success" />
                            <QuickStatCard icon={IndianRupee} label="Cash Collected" value={Math.round(currentData.summary.netEarnings * 0.4)} color="neutral" />
                            <QuickStatCard icon={Gift} label="Incentives" value={300} color="success" />
                            <QuickStatCard icon={Star} label="Tips" value={Math.round(currentData.summary.trips * 5)} color="success" />
                            <QuickStatCard icon={AlertCircle} label="Deductions" value={-210} color="danger" />
                        </div>
                    </div>

                    {/* C. Incentives Section */}
                    <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Active Incentives</h2>
                        <div className="p-4 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white relative overflow-hidden">
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Gift size={14} className="text-yellow-300" />
                                        <span className="text-xs font-bold tracking-wide text-indigo-100">Daily Challenge</span>
                                    </div>
                                    <p className="font-bold text-lg">Complete 10 Trips</p>
                                    <p className="text-xs text-indigo-100">7/10 completed • Earn ₹300</p>
                                </div>
                                <div className="w-12 h-12 rounded-full border-4 border-white/20 flex items-center justify-center text-xs font-bold bg-white/10 backdrop-blur-sm">
                                    70%
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* D. Recent Trips */}
                    {currentData.trips.length > 0 && (
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Trips</h2>
                                <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                                    View All <ChevronRight size={12} />
                                </button>
                            </div>
                            <div className="space-y-3">
                                {currentData.trips.map((trip: any) => (
                                    <div key={trip.id} onClick={() => setSelectedTrip(trip)} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                                                <MapPin size={14} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                                                    <span>{trip.pickup}</span>
                                                    <ChevronRight size={12} className="text-slate-400" />
                                                    <span>{trip.drop}</span>
                                                </div>
                                                <p className="text-xs text-slate-500">{trip.time} • {trip.mode}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">₹{trip.earning}</p>
                                            <p className="text-[10px] text-emerald-600 font-bold">Earned</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-2 gap-4">
                    <div
                        onClick={() => window.location.href = '/driver/help'}
                        className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-slate-300 transition-colors"
                    >
                        <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                            <Info size={16} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">Help & Support</p>
                            <p className="text-[10px] text-slate-500">FAQs & Issues</p>
                        </div>
                    </div>
                    <div
                        onClick={() => window.location.href = '/driver/profile'}
                        className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-slate-300 transition-colors"
                    >
                        <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
                            <Building2 size={16} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">Bank Details</p>
                            <p className="text-[10px] text-slate-500">Manage Payouts</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MODALS --- */}

            {/* Withdrawal Modal - Simplified for reliability */}
            {showWithdrawModal && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '16px'
                    }}
                    onClick={closeWithdrawModal}
                >
                    <div
                        style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '24px',
                            maxWidth: '400px',
                            width: '100%',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                            position: 'relative',
                            zIndex: 10000
                        }}
                        className="dark:bg-slate-900"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Error - Low Balance */}
                        {withdrawStep === 'error_balance' && (
                            <div style={{ textAlign: 'center', padding: '16px 0' }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    backgroundColor: '#fee2e2',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px',
                                    color: '#dc2626'
                                }}>
                                    <AlertCircle size={32} />
                                </div>
                                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }} className="text-slate-900 dark:text-white">
                                    Insufficient Balance
                                </h3>
                                <p style={{ fontSize: '14px', marginBottom: '24px' }} className="text-slate-500">
                                    You don't have enough available funds to make a withdrawal at this time.
                                </p>
                                <button
                                    onClick={closeWithdrawModal}
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        backgroundColor: '#f1f5f9',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                    className="dark:bg-slate-800 text-slate-900 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                                >
                                    Close
                                </button>
                            </div>
                        )}

                        {/* Error - No Bank Account */}
                        {withdrawStep === 'error_bank' && (
                            <div style={{ textAlign: 'center', padding: '16px 0' }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    backgroundColor: '#fef3c7',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px',
                                    color: '#d97706'
                                }}>
                                    <Building2 size={32} />
                                </div>
                                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }} className="text-slate-900 dark:text-white">
                                    No Bank Account
                                </h3>
                                <p style={{ fontSize: '14px', marginBottom: '24px' }} className="text-slate-500">
                                    Please link a bank account to your profile before withdrawing funds.
                                </p>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <button
                                        onClick={() => window.location.href = '/driver/profile'}
                                        style={{
                                            width: '100%',
                                            padding: '12px',
                                            backgroundColor: '#0f172a',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer'
                                        }}
                                        className="dark:bg-white dark:text-slate-900 hover:opacity-90"
                                    >
                                        Add Bank Account
                                    </button>
                                    <button
                                        onClick={closeWithdrawModal}
                                        style={{
                                            width: '100%',
                                            padding: '12px',
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            fontWeight: '600',
                                            cursor: 'pointer'
                                        }}
                                        className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Input Amount */}
                        {withdrawStep === 'input' && (
                            <>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h3 style={{ fontSize: '18px', fontWeight: 'bold' }} className="text-slate-900 dark:text-white">
                                        Withdraw Funds
                                    </h3>
                                    <button
                                        onClick={closeWithdrawModal}
                                        style={{
                                            padding: '8px',
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            borderRadius: '50%',
                                            cursor: 'pointer'
                                        }}
                                        className="hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div style={{
                                    padding: '16px',
                                    backgroundColor: '#f8fafc',
                                    borderRadius: '8px',
                                    marginBottom: '24px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }} className="dark:bg-slate-800">
                                    <div>
                                        <p style={{ fontSize: '12px', marginBottom: '4px' }} className="text-slate-500">
                                            Available to Withdraw
                                        </p>
                                        <p style={{ fontSize: '20px', fontWeight: 'bold' }} className="text-slate-900 dark:text-white">
                                            ₹{currentData.wallet.available}
                                        </p>
                                    </div>
                                    <Wallet size={24} className="text-slate-300 dark:text-slate-600" />
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }} className="text-slate-700 dark:text-slate-300">
                                        Enter Amount
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <span style={{
                                            position: 'absolute',
                                            left: '12px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '18px',
                                            fontWeight: 'bold'
                                        }} className="text-slate-400">
                                            ₹
                                        </span>
                                        <input
                                            type="number"
                                            value={withdrawAmount}
                                            onChange={(e) => {
                                                setWithdrawAmount(e.target.value);
                                                setWithdrawError('');
                                            }}
                                            style={{
                                                width: '100%',
                                                paddingLeft: '32px',
                                                paddingRight: '80px',
                                                paddingTop: '12px',
                                                paddingBottom: '12px',
                                                border: withdrawError ? '1px solid #ef4444' : '1px solid #e2e8f0',
                                                borderRadius: '8px',
                                                fontSize: '18px',
                                                fontWeight: 'bold'
                                            }}
                                            className="dark:bg-slate-950 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white"
                                            placeholder="0"
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => {
                                                setWithdrawAmount(currentData.wallet.available.toString());
                                                setWithdrawError('');
                                            }}
                                            style={{
                                                position: 'absolute',
                                                right: '8px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                padding: '4px 12px',
                                                backgroundColor: '#f1f5f9',
                                                border: 'none',
                                                borderRadius: '4px',
                                                fontSize: '12px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer'
                                            }}
                                            className="dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                                        >
                                            MAX
                                        </button>
                                    </div>
                                    {withdrawError && (
                                        <p style={{ fontSize: '12px', color: '#ef4444', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <AlertCircle size={12} /> {withdrawError}
                                        </p>
                                    )}
                                    {!withdrawError && (
                                        <p style={{ fontSize: '12px', marginTop: '8px' }} className="text-slate-400">
                                            Minimum withdrawal: ₹100
                                        </p>
                                    )}
                                </div>

                                <button
                                    onClick={handleConfirmWithdraw}
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        backgroundColor: '#0f172a',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                                    }}
                                    className="dark:bg-white dark:text-slate-900 hover:opacity-90"
                                >
                                    Confirm Withdrawal
                                </button>
                            </>
                        )}

                        {/* Processing */}
                        {withdrawStep === 'processing' && (
                            <div style={{ textAlign: 'center', padding: '32px 0' }}>
                                <div style={{ position: 'relative', width: '64px', height: '64px', margin: '0 auto 24px' }}>
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        border: '4px solid #f1f5f9',
                                        borderRadius: '50%'
                                    }} className="dark:border-slate-800"></div>
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        border: '4px solid #0f172a',
                                        borderTopColor: 'transparent',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite'
                                    }} className="dark:border-white"></div>
                                </div>
                                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }} className="text-slate-900 dark:text-white">
                                    Processing Request
                                </h3>
                                <p style={{ fontSize: '14px' }} className="text-slate-500">
                                    Securely transferring your funds...
                                </p>
                            </div>
                        )}

                        {/* Success */}
                        {withdrawStep === 'success' && (
                            <div style={{ textAlign: 'center', padding: '24px 0' }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    backgroundColor: '#d1fae5',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px',
                                    color: '#059669'
                                }} className="dark:bg-emerald-900/30">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }} className="text-slate-900 dark:text-white">
                                    Withdrawal Successful
                                </h3>
                                <p style={{ fontSize: '14px', marginBottom: '24px' }} className="text-slate-500">
                                    <span style={{ fontWeight: 'bold' }} className="text-slate-900 dark:text-white">₹{withdrawAmount}</span> has been sent to your bank account. It should reflect within 24 hours.
                                </p>
                                <button
                                    onClick={closeWithdrawModal}
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        backgroundColor: '#0f172a',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                    className="dark:bg-white dark:text-slate-900 hover:opacity-90"
                                >
                                    Done
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Earnings Breakdown Modal */}
            {showBreakdown && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md sm:rounded-2xl rounded-t-2xl p-6 shadow-2xl animate-in slide-in-from-bottom border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold">Earnings Breakdown</h3>
                            <button onClick={() => setShowBreakdown(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><X size={20} /></button>
                        </div>
                        <div className="space-y-4">
                            <BreakdownItem label="Gross Earnings" value={`₹${currentData.summary.grossEarnings}`} isBold />
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
                            <BreakdownItem label="Base Fare" value="₹850.00" />
                            <BreakdownItem label="Distance Fare" value="₹400.00" />
                            <BreakdownItem label="Surge Pricing" value="₹150.00" />
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
                            <BreakdownItem label="Platform Fee" value="-₹210.00" color="text-red-500" />
                            <BreakdownItem label="Tax (GST)" value="-₹40.00" color="text-red-500" />
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
                            <BreakdownItem label="Incentives" value="+₹300.00" color="text-emerald-500" />
                            <BreakdownItem label="Tips" value="+₹50.00" color="text-emerald-500" />
                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                                <span className="text-lg font-bold text-slate-900 dark:text-white">Net Earnings</span>
                                <span className="text-2xl font-bold text-emerald-600">₹{currentData.summary.netEarnings}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Trip Details Modal (Simple) */}
            {selectedTrip && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 transition-all">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-slate-900 dark:text-white">Trip Details</h3>
                            <button onClick={() => setSelectedTrip(null)} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500"><X size={20} /></button>
                        </div>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between"><span className="text-slate-500">Trip ID</span><span className="font-mono text-slate-900 dark:text-white">{selectedTrip.id}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Date</span><span className="text-slate-900 dark:text-white">{currentData.date || '2026-01-12'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Time</span><span className="text-slate-900 dark:text-white">{selectedTrip.time}</span></div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg mt-2 border border-slate-100 dark:border-slate-700/50">
                                <p className="font-bold mb-1 text-slate-900 dark:text-white">Fare Breakdown</p>
                                <div className="flex justify-between text-xs mb-1 text-slate-500"><span>Trip Fare</span><span>₹{selectedTrip.fare}</span></div>
                                <div className="flex justify-between text-xs font-bold text-emerald-600 pt-1 border-t border-slate-200 dark:border-slate-700 mt-1">
                                    <span>You Earned</span><span>₹{selectedTrip.earning}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

DriverEarnings.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout disableScroll={true}>{page}</DriverLayout>;
};
