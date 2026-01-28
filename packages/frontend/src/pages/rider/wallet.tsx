import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Wallet, DollarSign, TrendingUp, TrendingDown, Plus, CreditCard,
    Calendar, Filter, Download, X, Check, ArrowUpRight, ArrowDownLeft,
    Smartphone, Building2, ChevronRight
} from 'lucide-react';

interface Transaction {
    id: string;
    type: 'credit' | 'debit';
    amount: string;
    description: string;
    date: string;
    time: string;
    status: 'success' | 'pending' | 'failed';
    method?: string;
}

interface PaymentMethod {
    id: string;
    type: 'upi' | 'card' | 'bank';
    name: string;
    details: string;
    icon: any;
    primary: boolean;
}

export default function RiderWallet() {
    const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
    const [showAddMethodModal, setShowAddMethodModal] = useState(false);
    const [filter, setFilter] = useState<'all' | 'credit' | 'debit'>('all');
    const [addAmount, setAddAmount] = useState('');
    const [selectedMethod, setSelectedMethod] = useState('');
    const [addMoneySuccess, setAddMoneySuccess] = useState(false);
    const [methodAdded, setMethodAdded] = useState(false);

    const balance = '₹1,255';
    const totalSpent = '₹4,250';
    const totalAdded = '₹5,500';

    const transactions: Transaction[] = [
        {
            id: 'TXN-001',
            type: 'debit',
            amount: '₹245',
            description: 'Ride to Jubilee Hills',
            date: 'Dec 22, 2025',
            time: '5:30 PM',
            status: 'success',
            method: 'Wallet'
        },
        {
            id: 'TXN-002',
            type: 'credit',
            amount: '₹500',
            description: 'Wallet Recharge',
            date: 'Dec 21, 2025',
            time: '2:30 PM',
            status: 'success',
            method: 'UPI'
        },
        {
            id: 'TXN-003',
            type: 'debit',
            amount: '₹320',
            description: 'Ride to Gachibowli',
            date: 'Dec 20, 2025',
            time: '6:45 PM',
            status: 'success',
            method: 'Wallet'
        },
        {
            id: 'TXN-004',
            type: 'credit',
            amount: '₹1000',
            description: 'Wallet Recharge',
            date: 'Dec 19, 2025',
            time: '10:00 AM',
            status: 'success',
            method: 'Card'
        },
        {
            id: 'TXN-005',
            type: 'debit',
            amount: '₹180',
            description: 'Ride to Kukatpally',
            date: 'Dec 18, 2025',
            time: '2:15 PM',
            status: 'success',
            method: 'Wallet'
        },
        {
            id: 'TXN-006',
            type: 'credit',
            amount: '₹50',
            description: 'Cashback - 50 Rides Achievement',
            date: 'Dec 17, 2025',
            time: '4:00 PM',
            status: 'success',
            method: 'Cashback'
        }
    ];

    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
        {
            id: '1',
            type: 'upi',
            name: 'Google Pay',
            details: 'user@paytm',
            icon: Smartphone,
            primary: true
        },
        {
            id: '2',
            type: 'card',
            name: 'HDFC Credit Card',
            details: '**** **** **** 1234',
            icon: CreditCard,
            primary: false
        },
        {
            id: '3',
            type: 'bank',
            name: 'HDFC Bank',
            details: 'Account ****5678',
            icon: Building2,
            primary: false
        }
    ]);

    const filteredTransactions = transactions.filter(txn => {
        if (filter === 'all') return true;
        return txn.type === filter;
    });

    const quickAmounts = ['₹100', '₹200', '₹500', '₹1000'];

    const handleAddMoney = () => {
        if (!addAmount || !selectedMethod) {
            alert('Please enter amount and select payment method');
            return;
        }
        setAddMoneySuccess(true);
        setTimeout(() => {
            setAddMoneySuccess(false);
            setShowAddMoneyModal(false);
            setAddAmount('');
            setSelectedMethod('');
        }, 2000);
    };

    const handleAddMethod = () => {
        setMethodAdded(true);
        setTimeout(() => {
            setMethodAdded(false);
            setShowAddMethodModal(false);
        }, 2000);
    };

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
            {/* Header */}
            <div className="relative p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Wallet</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Manage your wallet and transactions
                    </p>
                </div>

                {/* Polished Premium Wave Blob */}
                <div className="absolute top-0 right-0 h-full w-1/2 pointer-events-none overflow-hidden">
                    <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full absolute top-0 right-0 text-sky-100/50 dark:text-sky-900/20 fill-current">
                        <defs>
                            <linearGradient id="header-gradient-wallet" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: 'rgb(224 242 254)' }} />
                                <stop offset="100%" style={{ stopColor: 'rgb(219 234 254)' }} />
                            </linearGradient>
                        </defs>
                        <path d="M500 0H0C20 60 120 180 280 140C400 110 460 200 500 200V0Z" fill="url(#header-gradient-wallet)" />
                    </svg>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5">
                {/* Single Encompassing Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                    {/* Balance Section */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Current Balance</p>
                                <p className="text-4xl font-bold text-slate-900 dark:text-white">{balance}</p>
                            </div>
                            <button
                                onClick={() => setShowAddMoneyModal(true)}
                                className="px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors flex items-center gap-2"
                            >
                                <Plus size={16} />
                                Add Money
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800">
                                <div className="flex items-center gap-2 mb-2">
                                    <TrendingUp size={16} className="text-emerald-600 dark:text-emerald-400" />
                                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Total Added</p>
                                </div>
                                <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">{totalAdded}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800">
                                <div className="flex items-center gap-2 mb-2">
                                    <TrendingDown size={16} className="text-red-600 dark:text-red-400" />
                                    <p className="text-xs font-semibold text-red-600 dark:text-red-400">Total Spent</p>
                                </div>
                                <p className="text-2xl font-bold text-red-900 dark:text-red-400">{totalSpent}</p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Methods Section */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Payment Methods</h2>
                            <button
                                onClick={() => setShowAddMethodModal(true)}
                                className="px-3 py-1.5 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-xs font-medium transition-colors flex items-center gap-1"
                            >
                                <Plus size={14} />
                                Add Method
                            </button>
                        </div>
                        <div className="space-y-3">
                            {paymentMethods.map((method) => {
                                const Icon = method.icon;
                                return (
                                    <div
                                        key={method.id}
                                        className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                <Icon size={18} className="text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                        {method.name}
                                                    </p>
                                                    {method.primary && (
                                                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                            Primary
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{method.details}</p>
                                            </div>
                                            <ChevronRight size={18} className="text-slate-400" />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Transactions Section */}
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Transaction History</h2>
                            <div className="flex gap-2">
                                {(['all', 'credit', 'debit'] as const).map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFilter(f)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === f
                                            ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        {f.charAt(0).toUpperCase() + f.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            {filteredTransactions.map((txn) => (
                                <div
                                    key={txn.id}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${txn.type === 'credit'
                                                ? 'bg-emerald-100 dark:bg-emerald-900/30'
                                                : 'bg-red-100 dark:bg-red-900/30'
                                                }`}>
                                                {txn.type === 'credit' ? (
                                                    <ArrowDownLeft size={18} className="text-emerald-600 dark:text-emerald-400" />
                                                ) : (
                                                    <ArrowUpRight size={18} className="text-red-600 dark:text-red-400" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                    {txn.description}
                                                </p>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                                        {txn.id}
                                                    </span>
                                                    {txn.method && (
                                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                                            via {txn.method}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                                    {txn.date} at {txn.time}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-lg font-bold ${txn.type === 'credit'
                                                ? 'text-emerald-600 dark:text-emerald-400'
                                                : 'text-red-600 dark:text-red-400'
                                                }`}>
                                                {txn.type === 'credit' ? '+' : '-'}{txn.amount}
                                            </p>
                                            <span className={`text-xs font-medium px-2 py-0.5 rounded ${txn.status === 'success'
                                                ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                : txn.status === 'pending'
                                                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                                                    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                                }`}>
                                                {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Download Statement */}
                        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <button className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors flex items-center justify-center gap-2">
                                <Download size={16} />
                                Download Statement
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Money Modal */}
            {showAddMoneyModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add Money to Wallet</h3>
                            <button onClick={() => setShowAddMoneyModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            {addMoneySuccess ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Money Added!</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        {addAmount} has been added to your wallet
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Enter Amount</label>
                                        <input
                                            type="number"
                                            value={addAmount}
                                            onChange={(e) => setAddAmount(e.target.value)}
                                            placeholder="₹0"
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>

                                    {/* Quick Amounts */}
                                    <div>
                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Quick Add</p>
                                        <div className="grid grid-cols-4 gap-2">
                                            {quickAmounts.map((amount) => (
                                                <button
                                                    key={amount}
                                                    onClick={() => setAddAmount(amount.replace('₹', ''))}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors"
                                                >
                                                    {amount}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Payment Method */}
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Select Payment Method</label>
                                        <div className="space-y-2">
                                            {paymentMethods.map((method) => {
                                                const Icon = method.icon;
                                                return (
                                                    <button
                                                        key={method.id}
                                                        onClick={() => setSelectedMethod(method.id)}
                                                        className={`w-full p-3 rounded-lg border transition-colors flex items-center gap-3 ${selectedMethod === method.id
                                                            ? 'border-blue-900 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10'
                                                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                                                            }`}
                                                    >
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                            <Icon size={16} className="text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <div className="flex-1 text-left">
                                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{method.name}</p>
                                                            <p className="text-xs text-slate-500 dark:text-slate-400">{method.details}</p>
                                                        </div>
                                                        {selectedMethod === method.id && (
                                                            <Check size={18} className="text-blue-600 dark:text-blue-400" />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            onClick={handleAddMoney}
                                            className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                        >
                                            Add Money
                                        </button>
                                        <button
                                            onClick={() => setShowAddMoneyModal(false)}
                                            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Add Payment Method Modal */}
            {showAddMethodModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add Payment Method</h3>
                            <button onClick={() => setShowAddMethodModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            {methodAdded ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Method Added!</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Payment method has been added successfully
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-3">
                                        <button className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-colors text-center">
                                            <Smartphone size={24} className="mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">UPI</p>
                                        </button>
                                        <button className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-colors text-center">
                                            <CreditCard size={24} className="mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">Card</p>
                                        </button>
                                        <button className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-colors text-center">
                                            <Building2 size={24} className="mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">Bank</p>
                                        </button>
                                    </div>
                                    <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                                        Select a payment method type to continue
                                    </p>
                                    <button
                                        onClick={handleAddMethod}
                                        className="w-full px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                    >
                                        Continue
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

RiderWallet.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
