import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaWallet, FaPlus, FaHistory, FaCheckCircle, FaTrash, FaCreditCard, FaUniversity, FaMobileAlt, FaChevronRight } from 'react-icons/fa';

export default function Payment() {
    const router = useRouter();
    const [view, setView] = useState<'main' | 'add-method' | 'history'>('main');

    // Data State
    const [balance, setBalance] = useState(1250);
    const [paymentMethods, setPaymentMethods] = useState([
        { id: 1, type: 'upi', name: 'Google Pay', details: 'user@okaxis', isDefault: true, icon: <FaMobileAlt /> },
        { id: 2, type: 'card', name: 'HDFC Debit', details: '•••• 4589', isDefault: false, icon: <FaCreditCard /> }
    ]);

    const [transactions, setTransactions] = useState([
        { id: 'TX123', date: 'Today, 10:30 AM', amount: -240, type: 'debit', desc: 'Ride to Office' },
        { id: 'TX122', date: 'Yesterday', amount: 500, type: 'credit', desc: 'Added to Wallet' },
        { id: 'TX121', date: '25 Dec 2024', amount: -650, type: 'debit', desc: 'Ride to Airport' },
    ]);

    // Add Method State
    const [newMethodType, setNewMethodType] = useState<'upi' | 'card' | 'bank'>('card');
    const [newMethodDetails, setNewMethodDetails] = useState('');

    const deleteMethod = (id: number) => {
        if (confirm('Delete this payment method?')) {
            setPaymentMethods(prev => prev.filter(m => m.id !== id));
        }
    };

    const setDefault = (id: number) => {
        setPaymentMethods(prev => prev.map(m => ({ ...m, isDefault: m.id === id })));
    };

    const handleAddMethod = () => {
        if (!newMethodDetails) return;
        const newM = {
            id: Date.now(),
            type: newMethodType,
            name: newMethodType === 'upi' ? 'New UPI' : 'New Card',
            details: newMethodDetails,
            isDefault: false,
            icon: newMethodType === 'upi' ? <FaMobileAlt /> : <FaCreditCard /> // Simplified
        };
        setPaymentMethods([...paymentMethods, newM]);
        setNewMethodDetails('');
        setView('main');
    };

    // --- SUB-SCREENS ---

    if (view === 'add-method') {
        return (
            <RiderLayout showHeader={false}>
                <div className="min-h-screen bg-slate-50">
                    <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                        <button onClick={() => setView('main')} className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700">
                            <FaArrowLeft size={16} />
                        </button>
                        <h1 className="text-sm font-bold text-slate-900">Add Payment Method</h1>
                    </div>

                    <div className="p-4 space-y-6">
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">Method Type</label>
                            <div className="flex gap-2">
                                {['upi', 'card', 'bank'].map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setNewMethodType(type as any)}
                                        className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase transition-all border ${newMethodType === type ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200'}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                                {newMethodType === 'upi' ? 'UPI ID' : newMethodType === 'card' ? 'Card Number' : 'Account Number'}
                            </label>
                            <input
                                type="text"
                                value={newMethodDetails}
                                onChange={e => setNewMethodDetails(e.target.value)}
                                placeholder={newMethodType === 'upi' ? 'ex: user@upi' : '0000 0000 0000 0000'}
                                className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-slate-900 transition-colors"
                            />
                        </div>

                        <button
                            onClick={handleAddMethod}
                            className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-200 active:scale-95 transition-all"
                        >
                            Save Method
                        </button>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    if (view === 'history') {
        return (
            <RiderLayout showHeader={false}>
                <div className="min-h-screen bg-slate-50">
                    <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                        <button onClick={() => setView('main')} className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700">
                            <FaArrowLeft size={16} />
                        </button>
                        <h1 className="text-sm font-bold text-slate-900">Transaction History</h1>
                    </div>
                    <div className="divide-y divide-slate-100 bg-white">
                        {transactions.map(txn => (
                            <div key={txn.id} className="p-4 flex items-center justify-between">
                                <div>
                                    <div className="text-sm font-bold text-slate-900">{txn.desc}</div>
                                    <div className="text-[10px] text-slate-500 font-medium mt-0.5">{txn.date} • {txn.id}</div>
                                </div>
                                <div className={`text-sm font-bold ${txn.type === 'credit' ? 'text-green-600' : 'text-slate-900'}`}>
                                    {txn.type === 'credit' ? '+' : ''}₹{Math.abs(txn.amount)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RiderLayout>
        );
    }

    // --- MAIN SCREEN ---
    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 pb-20">
                {/* Header */}
                <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700"
                    >
                        <FaArrowLeft size={16} />
                    </button>
                    <h1 className="text-sm font-bold text-slate-900">Payment</h1>
                </div>

                <div className="p-4 space-y-6">
                    {/* A. Wallet Summary */}
                    <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="text-xs font-medium text-slate-400 mb-1">Wallet Balance</div>
                            <div className="text-3xl font-bold mb-6">₹{balance.toLocaleString()}</div>

                            <div className="flex gap-3">
                                <button className="flex-1 bg-white text-slate-900 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                                    <FaPlus size={10} /> Add Money
                                </button>
                                <button
                                    onClick={() => setView('history')}
                                    className="px-4 bg-slate-800 text-white py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
                                >
                                    <FaHistory size={10} />
                                </button>
                            </div>
                        </div>
                        {/* Decor */}
                        <div className="absolute -right-4 -top-8 text-slate-800 opacity-50">
                            <FaWallet size={120} />
                        </div>
                    </div>

                    {/* B. Payment Methods */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Payment Methods</h3>
                            <button onClick={() => setView('add-method')} className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100">
                                + Add New
                            </button>
                        </div>

                        <div className="space-y-2">
                            {paymentMethods.map(method => (
                                <div key={method.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 relative overflow-hidden group">
                                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
                                        {method.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <div className="text-sm font-bold text-slate-900">{method.name}</div>
                                            {method.isDefault && (
                                                <span className="text-[9px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Default</span>
                                            )}
                                        </div>
                                        <div className="text-xs text-slate-400 font-medium">{method.details}</div>
                                    </div>

                                    {/* Actions (Only show Trash if not default, Set default if not default) */}
                                    <div className="flex items-center gap-2">
                                        {!method.isDefault && (
                                            <button onClick={() => setDefault(method.id)} className="p-2 text-slate-300 hover:text-green-600 transition-colors" title="Set Default">
                                                <FaCheckCircle size={14} />
                                            </button>
                                        )}
                                        <button onClick={() => deleteMethod(method.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors" title="Delete">
                                            <FaTrash size={12} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
