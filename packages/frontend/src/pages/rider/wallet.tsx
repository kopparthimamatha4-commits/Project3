import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    TrendingUp, TrendingDown, Plus, CreditCard,
    X, Check, ArrowUpRight, ArrowDownLeft,
    Smartphone, Building2, ChevronRight, ArrowLeft, Download, Trash2
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';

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
    const { user } = useAuth();
    const [balance, setBalance] = useState('₹0');
    const [formattedTransactions, setFormattedTransactions] = useState<Transaction[]>([]);
    const [totalAdded, setTotalAdded] = useState('₹0');
    const [totalSpent, setTotalSpent] = useState('₹0');

    const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
    const [showAddMethodModal, setShowAddMethodModal] = useState(false);
    const [filter, setFilter] = useState<'all' | 'credit' | 'debit'>('all');
    const [addAmount, setAddAmount] = useState('');
    const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState('');
    const [addMoneySuccess, setAddMoneySuccess] = useState(false);
    const [showTransactionModal, setShowTransactionModal] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
    const [downloadingStatement, setDownloadingStatement] = useState(false);
    const [methodAdded, setMethodAdded] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [methodToDelete, setMethodToDelete] = useState<string | null>(null);
    const [showMethodDetailModal, setShowMethodDetailModal] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
    const [isEditingMethod, setIsEditingMethod] = useState(false);
    const [showStatementEmailModal, setShowStatementEmailModal] = useState(false);
    const [statementEmailSent, setStatementEmailSent] = useState(false);

    // Add Method State
    const [methodStep, setMethodStep] = useState<'select' | 'details'>('select');
    const [selectedMethodType, setSelectedMethodType] = useState<'upi' | 'card' | 'bank' | null>(null);
    const [newMethodDetails, setNewMethodDetails] = useState({
        vpa: '',
        cardNumber: '',
        cardExpiry: '',
        cardCvv: '',
        cardName: '',
        accountNumber: '',
        ifsc: '',
        holderName: ''
    });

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
        }
    ]);

    const filteredTransactions = formattedTransactions.filter(txn => {
        if (filter === 'all') return true;
        return txn.type === filter;
    });

    const quickAmounts = ['₹100', '₹200', '₹500', '₹1000'];

    useEffect(() => {
        if (user?.id) {
            fetchWallet();
        }
    }, [user]);

    const fetchWallet = async () => {
        try {
            const res = await api.get(`/rider/wallet/${user?.id}`);
            if (res.success) {
                setBalance(`₹${res.data.balance || 0}`);
                setTotalAdded(`₹${res.data.totalAdded || 0}`);
                setTotalSpent(`₹${res.data.totalSpent || 0}`);

                // Map API transactions to UI format
                const txns = (res.data.transactions || []).map((t: any) => ({
                    id: t.id,
                    type: t.type,
                    amount: `₹${t.amount}`,
                    description: t.description,
                    date: t.date,
                    time: t.time,
                    status: t.status,
                    method: t.method
                }));
                setFormattedTransactions(txns);
            }
        } catch (err) {
            console.error('Failed to fetch wallet', err);
        }
    };

    const handleAddMoney = async () => {
        if (!addAmount || !selectedPaymentMethodId) {
            alert('Please enter amount and select payment method');
            return;
        }

        try {
            const res = await api.post(`/rider/wallet/${user?.id}/add-money`, {
                amount: Number(addAmount),
                method: paymentMethods.find(p => p.id === selectedPaymentMethodId)?.name || 'Wallet'
            });

            if (res.success) {
                setAddMoneySuccess(true);
                fetchWallet(); // Refresh
                setTimeout(() => {
                    setAddMoneySuccess(false);
                    setShowAddMoneyModal(false);
                    setAddAmount('');
                    setSelectedPaymentMethodId('');
                }, 2000);
            }
        } catch (err) {
            alert('Failed to add money');
        }
    };

    // ... (rest of component, replacing `transactions` reference with `formattedTransactions`)

    const handleDownloadStatement = () => {
        setShowStatementEmailModal(true);
        setStatementEmailSent(false);
    };

    const handleSendStatementEmail = () => {
        setDownloadingStatement(true);
        // Simulate sending email
        setTimeout(() => {
            setDownloadingStatement(false);
            setStatementEmailSent(true);
        }, 1500);
    };

    const handleDeleteMethod = (methodId: string) => {
        setMethodToDelete(methodId);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        if (methodToDelete) {
            setPaymentMethods(paymentMethods.filter(m => m.id !== methodToDelete));
            setMethodToDelete(null);
            setShowDeleteConfirm(false);
        }
    };

    const handleMethodClick = (method: PaymentMethod) => {
        setSelectedMethod(method);
        setShowMethodDetailModal(true);
        setIsEditingMethod(false);
    };

    const handleSaveMethodEdit = () => {
        if (selectedMethod) {
            setPaymentMethods(paymentMethods.map(m =>
                m.id === selectedMethod.id ? selectedMethod : m
            ));
            setIsEditingMethod(false);
            setShowMethodDetailModal(false);
        }
    };

    const resetAddMethodState = () => {
        setShowAddMethodModal(false);
        setMethodStep('select');
        setSelectedMethodType(null);
        setNewMethodDetails({
            vpa: '',
            cardNumber: '',
            cardExpiry: '',
            cardCvv: '',
            cardName: '',
            accountNumber: '',
            ifsc: '',
            holderName: ''
        });
        setMethodAdded(false);
    };

    const handleAddMethod = () => {
        // Validation logic would go here
        const newMethod: PaymentMethod = {
            id: Date.now().toString(),
            type: selectedMethodType as 'upi' | 'card' | 'bank',
            name: '',
            details: '',
            icon: Smartphone,
            primary: false
        };

        if (selectedMethodType === 'upi') {
            newMethod.name = 'UPI ID';
            newMethod.details = newMethodDetails.vpa;
            newMethod.icon = Smartphone;
        } else if (selectedMethodType === 'card') {
            newMethod.name = newMethodDetails.cardName || 'New Card';
            newMethod.details = `**** **** **** ${newMethodDetails.cardNumber.slice(-4)}`;
            newMethod.icon = CreditCard;
        } else if (selectedMethodType === 'bank') {
            newMethod.name = newMethodDetails.holderName || 'Bank Account';
            newMethod.details = `Account ****${newMethodDetails.accountNumber.slice(-4)}`;
            newMethod.icon = Building2;
        }

        setPaymentMethods([...paymentMethods, newMethod]);

        setMethodAdded(true);
        setTimeout(() => {
            resetAddMethodState();
        }, 1500);
    };

    const handleTransactionClick = (txn: Transaction) => {
        setSelectedTransaction(txn);
        setShowTransactionModal(true);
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
                                        onClick={() => handleMethodClick(method)}
                                        className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors cursor-pointer"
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
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteMethod(method.id);
                                                }}
                                                className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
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
                                    onClick={() => handleTransactionClick(txn)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer group"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${txn.type === 'credit'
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
                            <button
                                onClick={handleDownloadStatement}
                                disabled={downloadingStatement}
                                className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {downloadingStatement ? (
                                    <span className="animate-pulse">Downloading...</span>
                                ) : (
                                    <>
                                        <Download size={16} />
                                        Download Statement
                                    </>
                                )}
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
                                                        onClick={() => setSelectedPaymentMethodId(method.id)}
                                                        className={`w-full p-3 rounded-lg border transition-colors flex items-center gap-3 ${selectedPaymentMethodId === method.id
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
                                                        {selectedPaymentMethodId === method.id && (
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
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                            {methodStep === 'details' && (
                                <button
                                    onClick={() => {
                                        setMethodStep('select');
                                        setSelectedMethodType(null);
                                    }}
                                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                >
                                    <ArrowLeft size={20} />
                                </button>
                            )}
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex-1">
                                {methodStep === 'select' ? 'Add Payment Method' : `Add ${selectedMethodType?.toUpperCase()}`}
                            </h3>
                            <button onClick={resetAddMethodState} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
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
                            ) : methodStep === 'select' ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-3">
                                        <button
                                            onClick={() => { setSelectedMethodType('upi'); setMethodStep('details'); }}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-colors text-center"
                                        >
                                            <Smartphone size={24} className="mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">UPI</p>
                                        </button>
                                        <button
                                            onClick={() => { setSelectedMethodType('card'); setMethodStep('details'); }}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-colors text-center"
                                        >
                                            <CreditCard size={24} className="mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">Card</p>
                                        </button>
                                        <button
                                            onClick={() => { setSelectedMethodType('bank'); setMethodStep('details'); }}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-colors text-center"
                                        >
                                            <Building2 size={24} className="mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                            <p className="text-xs font-medium text-slate-900 dark:text-white">Bank</p>
                                        </button>
                                    </div>
                                    <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                                        Select a payment method type to continue
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {selectedMethodType === 'upi' && (
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">UPI ID</label>
                                            <input
                                                type="text"
                                                placeholder="example@okaxis"
                                                value={newMethodDetails.vpa}
                                                onChange={(e) => setNewMethodDetails({ ...newMethodDetails, vpa: e.target.value })}
                                                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                            />
                                        </div>
                                    )}
                                    {selectedMethodType === 'card' && (
                                        <>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Card Number</label>
                                                <input
                                                    type="text"
                                                    placeholder="0000 0000 0000 0000"
                                                    value={newMethodDetails.cardNumber}
                                                    onChange={(e) => setNewMethodDetails({ ...newMethodDetails, cardNumber: e.target.value })}
                                                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Expiry</label>
                                                    <input
                                                        type="text"
                                                        placeholder="MM/YY"
                                                        value={newMethodDetails.cardExpiry}
                                                        onChange={(e) => setNewMethodDetails({ ...newMethodDetails, cardExpiry: e.target.value })}
                                                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">CVV</label>
                                                    <input
                                                        type="password"
                                                        placeholder="123"
                                                        value={newMethodDetails.cardCvv}
                                                        onChange={(e) => setNewMethodDetails({ ...newMethodDetails, cardCvv: e.target.value })}
                                                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Name on Card</label>
                                                <input
                                                    type="text"
                                                    placeholder="John Doe"
                                                    value={newMethodDetails.cardName}
                                                    onChange={(e) => setNewMethodDetails({ ...newMethodDetails, cardName: e.target.value })}
                                                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                />
                                            </div>
                                        </>
                                    )}
                                    {selectedMethodType === 'bank' && (
                                        <>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Account Number</label>
                                                <input
                                                    type="text"
                                                    placeholder="0000000000"
                                                    value={newMethodDetails.accountNumber}
                                                    onChange={(e) => setNewMethodDetails({ ...newMethodDetails, accountNumber: e.target.value })}
                                                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">IFSC Code</label>
                                                <input
                                                    type="text"
                                                    placeholder="BANK0001234"
                                                    value={newMethodDetails.ifsc}
                                                    onChange={(e) => setNewMethodDetails({ ...newMethodDetails, ifsc: e.target.value })}
                                                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Account Holder Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="John Doe"
                                                    value={newMethodDetails.holderName}
                                                    onChange={(e) => setNewMethodDetails({ ...newMethodDetails, holderName: e.target.value })}
                                                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <button
                                        onClick={handleAddMethod}
                                        className="w-full px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                    >
                                        Verify & Save
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Transaction Detail Modal */}
            {showTransactionModal && selectedTransaction && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm overflow-hidden">
                        <div className={`p-6 text-center ${selectedTransaction.type === 'credit'
                            ? 'bg-emerald-50 dark:bg-emerald-900/10'
                            : 'bg-red-50 dark:bg-red-900/10'
                            }`}>
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${selectedTransaction.type === 'credit'
                                ? 'bg-emerald-100 dark:bg-emerald-900/30'
                                : 'bg-red-100 dark:bg-red-900/30'
                                }`}>
                                {selectedTransaction.type === 'credit' ? (
                                    <ArrowDownLeft size={32} className="text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                    <ArrowUpRight size={32} className="text-red-600 dark:text-red-400" />
                                )}
                            </div>
                            <h3 className={`text-2xl font-bold mb-1 ${selectedTransaction.type === 'credit'
                                ? 'text-emerald-900 dark:text-emerald-400'
                                : 'text-red-900 dark:text-red-400'
                                }`}>
                                {selectedTransaction.type === 'credit' ? '+' : '-'}{selectedTransaction.amount}
                            </h3>
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                {selectedTransaction.status.toUpperCase()}
                            </p>
                        </div>

                        <div className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Description</p>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{selectedTransaction.description}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Date</p>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTransaction.date}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Time</p>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTransaction.time}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Transaction ID</p>
                                        <p className="text-sm font-mono font-medium text-slate-900 dark:text-white">{selectedTransaction.id}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Payment Method</p>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTransaction.method || '-'}</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowTransactionModal(false)}
                                className="w-full mt-6 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm p-6">
                        <div className="text-center mb-6">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
                                <Trash2 size={24} className="text-red-600 dark:text-red-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Delete Payment Method?</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Are you sure you want to delete this payment method? This action cannot be undone.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Payment Method Detail/Edit Modal */}
            {showMethodDetailModal && selectedMethod && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Payment Method Details</h3>
                            <button onClick={() => setShowMethodDetailModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Type</label>
                                    <div className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white capitalize">
                                        {selectedMethod.type}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Name</label>
                                    {isEditingMethod ? (
                                        <input
                                            type="text"
                                            value={selectedMethod.name}
                                            onChange={(e) => setSelectedMethod({ ...selectedMethod, name: e.target.value })}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                        />
                                    ) : (
                                        <div className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white">
                                            {selectedMethod.name}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Details</label>
                                    {isEditingMethod ? (
                                        <input
                                            type="text"
                                            value={selectedMethod.details}
                                            onChange={(e) => setSelectedMethod({ ...selectedMethod, details: e.target.value })}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                                        />
                                    ) : (
                                        <div className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white">
                                            {selectedMethod.details}
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Set as Primary</span>
                                    <button
                                        onClick={() => setSelectedMethod({ ...selectedMethod, primary: !selectedMethod.primary })}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${selectedMethod.primary ? 'bg-blue-900' : 'bg-slate-300 dark:bg-slate-600'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${selectedMethod.primary ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-3 mt-6">
                                {isEditingMethod ? (
                                    <>
                                        <button
                                            onClick={() => setIsEditingMethod(false)}
                                            className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleSaveMethodEdit}
                                            className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                        >
                                            Save Changes
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => setShowMethodDetailModal(false)}
                                            className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                        >
                                            Close
                                        </button>
                                        <button
                                            onClick={() => setIsEditingMethod(true)}
                                            className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                        >
                                            Edit
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Statement Email Modal */}
            {showStatementEmailModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm overflow-hidden relative">
                        {/* Premium Gradient Background Element */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                        <div className="p-6 relative z-10 text-center">
                            {statementEmailSent ? (
                                <div className="py-4">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Email Sent!</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">
                                        Your statement has been sent to your registered email address.
                                    </p>
                                    <button
                                        onClick={() => setShowStatementEmailModal(false)}
                                        className="w-full px-4 py-2.5 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold hover:bg-blue-950 dark:hover:bg-blue-900 transition-colors shadow-lg shadow-blue-900/20"
                                    >
                                        Done
                                    </button>
                                </div>
                            ) : (
                                <div className="py-2">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-6">
                                        <Download size={32} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Download Statement</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                                        The statement can be sent to your registered email address. Would you like to proceed?
                                    </p>
                                    <div className="flex flex-col gap-3">
                                        <button
                                            onClick={handleSendStatementEmail}
                                            disabled={downloadingStatement}
                                            className="w-full px-4 py-3 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold hover:bg-blue-950 dark:hover:bg-blue-900 transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2"
                                        >
                                            {downloadingStatement ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    Sending...
                                                </>
                                            ) : (
                                                'Send to Email'
                                            )}
                                        </button>
                                        <button
                                            onClick={() => setShowStatementEmailModal(false)}
                                            className="w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold transition-colors"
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
        </div>
    );
}

RiderWallet.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
