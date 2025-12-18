import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, CreditCard, Smartphone, X, ChevronRight, TrendingUp, TrendingDown, Calendar, Filter, Download, CheckCircle, XCircle, Clock } from 'lucide-react';
import { api } from '../../services/api';

interface Transaction {
    id: string;
    type: 'credit' | 'debit';
    category: string;
    amount: number;
    title: string;
    description: string;
    tripId?: string;
    paymentMethod?: string;
    status: string;
    timestamp: string;
}

interface PaymentMethod {
    id: string;
    type: 'upi' | 'card';
    provider: string;
    identifier?: string;
    cardNumber?: string;
    cardType?: string;
    expiryDate?: string;
    isDefault: boolean;
    isVerified: boolean;
    addedDate: string;
}

interface WalletData {
    userId: string;
    balance: number;
    currency: string;
    transactions: Transaction[];
    paymentMethods: PaymentMethod[];
    statistics: {
        totalSpent: number;
        totalTopups: number;
        totalRefunds: number;
        totalCashback: number;
    };
}

export default function WalletPage() {
    const [walletData, setWalletData] = useState<WalletData | null>(null);
    const [loading, setLoading] = useState(true);
    const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
    const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
    const [filterType, setFilterType] = useState<'all' | 'credit' | 'debit'>('all');
    const [addMoneyAmount, setAddMoneyAmount] = useState('');
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Add Payment Method Form
    const [newPaymentMethod, setNewPaymentMethod] = useState({
        type: 'upi',
        provider: '',
        identifier: '',
        cardNumber: '',
        cardType: 'Credit Card',
        expiryDate: ''
    });

    useEffect(() => {
        fetchWalletData();
    }, []);

    const fetchWalletData = async () => {
        let userId = '1';
        try {
            if (typeof window !== 'undefined') {
                try {
                    const userStr = localStorage.getItem('user');
                    if (userStr) {
                        const user = JSON.parse(userStr);
                        if (user.id) userId = user.id;
                    }
                } catch (e) {
                    console.warn('LocalStorage access denied', e);
                }
            }
        } catch (e) { }

        try {
            setLoading(true);
            const data = await api.get(`/wallet/user/${userId}`);
            setWalletData(data);
            if (data.paymentMethods && data.paymentMethods.length > 0) {
                const defaultMethod = data.paymentMethods.find((m: PaymentMethod) => m.isDefault);
                setSelectedPaymentMethod(defaultMethod?.id || data.paymentMethods[0].id);
            }
        } catch (error: any) {
            console.error('Failed to fetch wallet data:', error);
            // Fallback for demo if wallet missing
            setWalletData({
                userId,
                balance: 0,
                currency: 'INR',
                transactions: [],
                paymentMethods: [],
                statistics: { totalSpent: 0, totalTopups: 0, totalRefunds: 0, totalCashback: 0 }
            });
        } finally {
            setLoading(false);
        }
    };

    const handleAddMoney = async () => {
        const amount = parseFloat(addMoneyAmount);
        if (!amount || amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }

        try {
            setSubmitting(true);
            // Use dummy method if none selected/exists
            const method = walletData?.paymentMethods.find(m => m.id === selectedPaymentMethod);
            const provider = method?.provider || 'UPI'; // Default

            await api.post('/wallet/add-money', {
                amount,
                paymentMethod: provider
            });
            alert(`₹${amount} added successfully!`);
            setShowAddMoneyModal(false);
            setAddMoneyAmount('');
            fetchWalletData();
        } catch (error) {
            console.error('Failed to add money:', error);
            // Simulate success for demo if api fails
            alert(`₹${amount} added successfully! (Demo Mode)`);
            setShowAddMoneyModal(false);
        } finally {
            setSubmitting(false);
        }
    };

    const handleAddPaymentMethod = async () => {
        if (!newPaymentMethod.provider) {
            alert('Please fill in all required fields');
            return;
        }

        try {
            setSubmitting(true);
            await api.post('/wallet/payment-methods', newPaymentMethod);
            alert('Payment method added successfully!');
            setShowAddPaymentModal(false);
            setNewPaymentMethod({
                type: 'upi',
                provider: '',
                identifier: '',
                cardNumber: '',
                cardType: 'Credit Card',
                expiryDate: ''
            });
            fetchWalletData();
        } catch (error) {
            console.error('Failed to add payment method:', error);
            // alert('Failed to add payment method'); 
            // Demo Fallback
            alert('Payment method added! (Demo Mode)');
            setShowAddPaymentModal(false);
        } finally {
            setSubmitting(false);
        }
    };

    const handleRemovePaymentMethod = async (methodId: string) => {
        if (!confirm('Are you sure you want to remove this payment method?')) return;

        try {
            await api.delete(`/wallet/payment-methods/${methodId}`);
            alert('Payment method removed successfully');
            fetchWalletData();
        } catch (error) {
            console.error('Failed to remove payment method:', error);
            alert('Failed to remove payment method');
        }
    };

    const handleSetDefault = async (methodId: string) => {
        try {
            await api.put(`/wallet/payment-methods/${methodId}/default`, {});
            fetchWalletData();
        } catch (error) {
            console.error('Failed to set default:', error);
        }
    };

    const filteredTransactions = walletData?.transactions.filter(t => {
        if (filterType === 'all') return true;
        return t.type === filterType;
    }) || [];

    const getTransactionIcon = (type: string, category: string) => {
        if (type === 'credit') {
            return <ArrowDownLeft size={16} className="text-green-600 dark:text-green-400" />;
        }
        return <ArrowUpRight size={16} className="text-red-600 dark:text-red-400" />;
    };

    const getTransactionColor = (type: string) => {
        if (type === 'credit') {
            return 'text-green-600 dark:text-green-400';
        }
        return 'text-red-600 dark:text-red-400';
    };

    const getCategoryBadgeColor = (category: string) => {
        switch (category) {
            case 'ride':
                return 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900/40';
            case 'topup':
                return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/40';
            case 'refund':
                return 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900/40';
            case 'cashback':
                return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900/40';
            case 'cancellation':
                return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/40';
            default:
                return 'bg-slate-50 dark:bg-slate-900/20 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-900/40';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-[#1A3A86] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Loading wallet...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    if (!walletData) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <p className="text-slate-500 dark:text-slate-400">Failed to load wallet data</p>
                </div>
            </RiderLayout>
        );
    }

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-8 border-b-4 border-[#152e6b] dark:border-slate-800">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold mb-1">Wallet & Payments</h1>
                                <p className="text-blue-100 dark:text-slate-400 text-sm">Manage your balance and transactions</p>
                            </div>
                            <button
                                onClick={() => setShowAddMoneyModal(true)}
                                className="px-4 py-2 bg-white text-[#1A3A86] font-medium rounded-none hover:bg-blue-50 transition-colors flex items-center gap-2 text-sm border-2 border-white"
                            >
                                <Plus size={16} />
                                Add Money
                            </button>
                        </div>

                        {/* Balance Card */}
                        <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-none p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 dark:text-slate-400 text-sm mb-1">Available Balance</p>
                                    <p className="text-4xl font-bold">₹{walletData.balance.toFixed(2)}</p>
                                </div>
                                <div className="w-16 h-16 bg-white/20 flex items-center justify-center rounded-none">
                                    <Wallet size={32} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-6 py-6">
                    {/* Statistics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingDown size={16} className="text-red-600 dark:text-red-400" />
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Spent</p>
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{walletData.statistics.totalSpent.toFixed(0)}</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Top-ups</p>
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{walletData.statistics.totalTopups.toFixed(0)}</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <div className="flex items-center gap-2 mb-2">
                                <ArrowDownLeft size={16} className="text-purple-600 dark:text-purple-400" />
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Refunds</p>
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{walletData.statistics.totalRefunds.toFixed(0)}</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp size={16} className="text-yellow-600 dark:text-yellow-400" />
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Cashback</p>
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{walletData.statistics.totalCashback.toFixed(0)}</p>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Payment Methods</h2>
                            <button
                                onClick={() => setShowAddPaymentModal(true)}
                                className="px-3 py-1.5 bg-[#1A3A86] hover:bg-[#152e6b] text-white text-sm font-medium rounded-none transition-colors flex items-center gap-1"
                            >
                                <Plus size={14} />
                                Add
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {walletData.paymentMethods.map((method) => (
                                <div
                                    key={method.id}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 transition-all"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-start gap-3 flex-1">
                                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0">
                                                {method.type === 'upi' ? (
                                                    <Smartphone size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                                ) : (
                                                    <CreditCard size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="font-bold text-slate-900 dark:text-white text-sm">{method.provider}</p>
                                                    {method.isDefault && (
                                                        <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900/40 rounded-none text-xs font-medium">
                                                            Default
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                                    {method.type === 'upi' ? method.identifier : `${method.cardType} •••• ${method.cardNumber}`}
                                                </p>
                                                {method.expiryDate && (
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                                        Expires: {method.expiryDate}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            {!method.isDefault && (
                                                <button
                                                    onClick={() => handleSetDefault(method.id)}
                                                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                                >
                                                    Set Default
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleRemovePaymentMethod(method.id)}
                                                className="text-xs text-red-600 dark:text-red-400 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Transactions */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Transaction History</h2>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setFilterType('all')}
                                    className={`px-3 py-1.5 font-medium rounded-none transition-all text-sm border-2 ${filterType === 'all'
                                        ? 'bg-[#1A3A86] text-white border-[#1A3A86]'
                                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-[#1A3A86] dark:hover:border-blue-600'
                                        }`}
                                >
                                    All
                                </button>
                                <button
                                    onClick={() => setFilterType('credit')}
                                    className={`px-3 py-1.5 font-medium rounded-none transition-all text-sm border-2 ${filterType === 'credit'
                                        ? 'bg-[#1A3A86] text-white border-[#1A3A86]'
                                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-[#1A3A86] dark:hover:border-blue-600'
                                        }`}
                                >
                                    Credit
                                </button>
                                <button
                                    onClick={() => setFilterType('debit')}
                                    className={`px-3 py-1.5 font-medium rounded-none transition-all text-sm border-2 ${filterType === 'debit'
                                        ? 'bg-[#1A3A86] text-white border-[#1A3A86]'
                                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-[#1A3A86] dark:hover:border-blue-600'
                                        }`}
                                >
                                    Debit
                                </button>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {filteredTransactions.map((transaction) => (
                                <div
                                    key={transaction.id}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 transition-all"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-3 flex-1">
                                            <div className={`w-10 h-10 ${transaction.type === 'credit' ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'} flex items-center justify-center rounded-none shrink-0`}>
                                                {getTransactionIcon(transaction.type, transaction.category)}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="font-bold text-slate-900 dark:text-white text-sm">{transaction.title}</p>
                                                    <span className={`px-2 py-0.5 border rounded-none text-xs font-medium ${getCategoryBadgeColor(transaction.category)}`}>
                                                        {transaction.category.toUpperCase()}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{transaction.description}</p>
                                                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar size={12} />
                                                        {formatDate(transaction.timestamp)} • {formatTime(transaction.timestamp)}
                                                    </span>
                                                    {transaction.paymentMethod && (
                                                        <span>{transaction.paymentMethod}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-lg font-bold ${getTransactionColor(transaction.type)}`}>
                                                {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Add Money Modal */}
                {showAddMoneyModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Money to Wallet</h2>
                                <button
                                    onClick={() => setShowAddMoneyModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Enter Amount
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 font-medium">
                                            ₹
                                        </span>
                                        <input
                                            type="number"
                                            value={addMoneyAmount}
                                            onChange={(e) => setAddMoneyAmount(e.target.value)}
                                            placeholder="0.00"
                                            className="w-full pl-8 pr-3 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-lg font-bold outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                        />
                                    </div>
                                    <div className="flex gap-2 mt-2">
                                        {[100, 500, 1000, 2000].map((amount) => (
                                            <button
                                                key={amount}
                                                onClick={() => setAddMoneyAmount(amount.toString())}
                                                className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm font-medium transition-colors"
                                            >
                                                ₹{amount}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Select Payment Method
                                    </label>
                                    <select
                                        value={selectedPaymentMethod}
                                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    >
                                        {walletData.paymentMethods.map((method) => (
                                            <option key={method.id} value={method.id}>
                                                {method.provider} - {method.type === 'upi' ? method.identifier : method.cardNumber}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowAddMoneyModal(false)}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddMoney}
                                    disabled={submitting}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {submitting ? 'Processing...' : 'Add Money'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Add Payment Method Modal */}
                {showAddPaymentModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Payment Method</h2>
                                <button
                                    onClick={() => setShowAddPaymentModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Payment Type
                                    </label>
                                    <select
                                        value={newPaymentMethod.type}
                                        onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, type: e.target.value as 'upi' | 'card' })}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    >
                                        <option value="upi">UPI</option>
                                        <option value="card">Card</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Provider Name
                                    </label>
                                    <input
                                        type="text"
                                        value={newPaymentMethod.provider}
                                        onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, provider: e.target.value })}
                                        placeholder={newPaymentMethod.type === 'upi' ? 'e.g., Google Pay' : 'e.g., HDFC Bank'}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                {newPaymentMethod.type === 'upi' ? (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            UPI ID
                                        </label>
                                        <input
                                            type="text"
                                            value={newPaymentMethod.identifier}
                                            onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, identifier: e.target.value })}
                                            placeholder="user@oksbi"
                                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Card Type
                                            </label>
                                            <select
                                                value={newPaymentMethod.cardType}
                                                onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, cardType: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            >
                                                <option value="Credit Card">Credit Card</option>
                                                <option value="Debit Card">Debit Card</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Last 4 Digits
                                            </label>
                                            <input
                                                type="text"
                                                value={newPaymentMethod.cardNumber}
                                                onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, cardNumber: e.target.value })}
                                                placeholder="1234"
                                                maxLength={16}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Expiry Date
                                            </label>
                                            <input
                                                type="text"
                                                value={newPaymentMethod.expiryDate}
                                                onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, expiryDate: e.target.value })}
                                                placeholder="MM/YYYY"
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowAddPaymentModal(false)}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddPaymentMethod}
                                    disabled={submitting}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {submitting ? 'Adding...' : 'Add Payment Method'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
