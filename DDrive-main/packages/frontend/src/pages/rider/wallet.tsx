import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { CreditCard, Wallet, Plus, ChevronRight, ArrowUpRight, ArrowDownLeft, Download, X, Trash2, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Transaction {
    id: number;
    title: string;
    date: string;
    amount: number;
    type: string;
    method: string;
}

export default function RiderWallet() {
    const [balance, setBalance] = useState(450);
    const [amountToAdd, setAmountToAdd] = useState('');
    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: 1, title: 'Ride Payment', date: 'Today, 10:30 AM', amount: -250, type: 'debit', method: 'Wallet' },
        { id: 2, title: 'Wallet Top-up', date: 'Nov 28, 5:00 PM', amount: 500, type: 'credit', method: 'UPI' },
        { id: 3, title: 'Ride Payment', date: 'Nov 25, 2:45 PM', amount: -850, type: 'debit', method: 'Credit Card' },
        { id: 4, title: 'Refund', date: 'Nov 24, 1:00 PM', amount: 120, type: 'credit', method: 'Wallet' },
        { id: 5, title: 'Ride Payment', date: 'Nov 20, 9:15 AM', amount: -150, type: 'debit', method: 'Wallet' },
    ]);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

    // Payment Methods State
    const [paymentMethods, setPaymentMethods] = useState([
        { id: 1, type: 'upi', name: 'Google Pay', detail: 'Linked ••••@oksbi' },
        { id: 2, type: 'card', name: 'HDFC Visa', detail: 'Expires 12/26' }
    ]);
    const [isAddingMethod, setIsAddingMethod] = useState(false);
    const [newMethod, setNewMethod] = useState({ type: 'upi', name: '', detail: '' });

    const handleAddMoney = () => {
        const amount = parseFloat(amountToAdd);
        if (amount > 0) {
            setBalance(prev => prev + amount);
            const newTx = {
                id: Date.now(),
                title: 'Wallet Top-up',
                date: 'Just now',
                amount: amount,
                type: 'credit',
                method: 'UPI'
            };
            setTransactions([newTx, ...transactions]);
            setAmountToAdd('');
        }
    };

    const handleAddMethod = () => {
        if (newMethod.name && newMethod.detail) {
            setPaymentMethods([...paymentMethods, { id: Date.now(), ...newMethod }]);
            setNewMethod({ type: 'upi', name: '', detail: '' });
            setIsAddingMethod(false);
        }
    };

    const handleDeleteMethod = (id: number) => {
        setPaymentMethods(paymentMethods.filter(m => m.id !== id));
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 lg:pt-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 shrink-0 invisible"></div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Wallet</h1>
                                <p className="text-slate-500 dark:text-slate-400">Manage your balance and payment methods</p>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="h-10 px-4 gap-2 rounded-xl border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm font-medium flex items-center"
                        >
                            <Download size={18} />
                            <span>Statements</span>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Left Column: Balance & Methods */}
                        <div className="space-y-8">
                            {/* Balance Card */}
                            <div className="bg-white dark:bg-slate-900 p-8 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">Total Balance</p>
                                            <h2 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white">₹{balance.toFixed(2)}</h2>
                                        </div>
                                        <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400">
                                            <Wallet size={24} />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex gap-2">
                                            <div className="relative flex-1">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                                                <input
                                                    type="number"
                                                    placeholder="Enter amount"
                                                    value={amountToAdd}
                                                    onChange={(e) => setAmountToAdd(e.target.value)}
                                                    className="w-full pl-8 pr-4 h-10 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:border-[#1A3A86] focus:bg-white dark:focus:bg-slate-900 transition-all font-medium text-sm"
                                                />
                                            </div>
                                            <Button
                                                onClick={handleAddMoney}
                                                className="bg-[#1A3A86] hover:bg-[#152e6b] text-white border-none px-6 h-10 rounded-lg font-bold shadow-sm shadow-blue-200 dark:shadow-none text-sm flex items-center"
                                                disabled={!amountToAdd}
                                            >
                                                <Plus size={18} className="mr-2" /> Add
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Methods */}
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Payment Methods</h3>
                                </div>
                                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors">
                                    {paymentMethods.map((method) => (
                                        <div key={method.id} className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:shadow-sm transition-all">
                                                    {method.type === 'upi' ? <span className="font-bold text-xs">UPI</span> : <CreditCard size={20} />}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 dark:text-white">{method.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{method.detail}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteMethod(method.id)}
                                                className="p-2 text-slate-300 dark:text-slate-600 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}

                                    {isAddingMethod ? (
                                        <div className="p-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800 space-y-3 animate-in fade-in">
                                            <select
                                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                                                value={newMethod.type}
                                                onChange={e => setNewMethod({ ...newMethod, type: e.target.value })}
                                            >
                                                <option value="upi">UPI</option>
                                                <option value="card">Card</option>
                                            </select>
                                            <input
                                                type="text"
                                                placeholder={newMethod.type === 'upi' ? "App Name (e.g. PhonePe)" : "Card Name"}
                                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                                                value={newMethod.name}
                                                onChange={e => setNewMethod({ ...newMethod, name: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder={newMethod.type === 'upi' ? "UPI ID" : "Card Number / Expiry"}
                                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                                                value={newMethod.detail}
                                                onChange={e => setNewMethod({ ...newMethod, detail: e.target.value })}
                                            />
                                            <div className="flex gap-2">
                                                <Button size="sm" onClick={handleAddMethod} className="bg-[#1A3A86] text-white">Save</Button>
                                                <Button size="sm" variant="ghost" onClick={() => setIsAddingMethod(false)} className="dark:text-slate-300 dark:hover:bg-slate-700">Cancel</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setIsAddingMethod(true)}
                                            className="w-full p-4 flex items-center justify-center gap-2 text-[#1A3A86] dark:text-blue-400 font-bold hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors"
                                        >
                                            <Plus size={18} /> Add New Method
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Transactions */}
                        <div className="lg:col-span-2">
                            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden h-full flex flex-col transition-colors">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 sticky top-0 z-10 transition-colors">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Transaction History</h3>
                                    <div className="flex gap-2">
                                        <select className="bg-slate-100 dark:bg-slate-800 border-none text-sm font-medium rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-[#1A3A86] h-9 text-slate-700 dark:text-slate-300">
                                            <option>All Types</option>
                                            <option>Credits</option>
                                            <option>Debits</option>
                                        </select>
                                        <select className="bg-slate-100 dark:bg-slate-800 border-none text-sm font-medium rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-[#1A3A86] h-9 text-slate-700 dark:text-slate-300">
                                            <option>Last 30 Days</option>
                                            <option>Last 3 Months</option>
                                            <option>Last Year</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                    {transactions.map((tx) => (
                                        <div
                                            key={tx.id}
                                            onClick={() => setSelectedTransaction(tx)}
                                            className="flex items-center justify-between p-4 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:shadow-sm transition-all cursor-pointer group"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${tx.type === 'credit' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 group-hover:bg-green-200 dark:group-hover:bg-green-900/50' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                                                    }`}>
                                                    {tx.type === 'credit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 dark:text-white">{tx.title}</h4>
                                                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                                                        <span>{tx.date}</span>
                                                        <span>•</span>
                                                        <span>{tx.method}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className={`block font-bold text-lg ${tx.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'}`}>
                                                    {tx.type === 'credit' ? '+' : '-'}₹{Math.abs(tx.amount)}
                                                </span>
                                                <ChevronRight size={16} className="inline-block text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all mt-1" />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center">
                                    <button className="text-[#1A3A86] dark:text-blue-400 text-sm font-bold hover:underline">View All Transactions</button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Transaction Details Modal */}
                {selectedTransaction && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800 transition-colors">
                            <div className="p-6 text-center border-b border-slate-100 dark:border-slate-800 relative">
                                <button
                                    onClick={() => setSelectedTransaction(null)}
                                    className="absolute right-4 top-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                                <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${selectedTransaction.type === 'credit' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                                    }`}>
                                    {selectedTransaction.type === 'credit' ? <ArrowDownLeft size={32} /> : <ArrowUpRight size={32} />}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{selectedTransaction.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">{selectedTransaction.date}</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800">
                                    <span className="text-slate-500 dark:text-slate-400 font-medium">Amount</span>
                                    <span className={`font-bold text-lg ${selectedTransaction.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'}`}>
                                        {selectedTransaction.type === 'credit' ? '+' : '-'}₹{Math.abs(selectedTransaction.amount)}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800">
                                    <span className="text-slate-500 dark:text-slate-400 font-medium">Payment Method</span>
                                    <span className="font-bold text-slate-900 dark:text-white">{selectedTransaction.method}</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800">
                                    <span className="text-slate-500 dark:text-slate-400 font-medium">Transaction ID</span>
                                    <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-600 dark:text-slate-300">TXN{selectedTransaction.id}8823</span>
                                </div>
                                <div className="flex justify-between items-center py-2">
                                    <span className="text-slate-500 dark:text-slate-400 font-medium">Status</span>
                                    <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-bold text-sm bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                                        <Check size={14} /> Successful
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800">
                                <Button className="w-full bg-[#1A3A86] hover:bg-[#152e6b] text-white">Download Receipt</Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
