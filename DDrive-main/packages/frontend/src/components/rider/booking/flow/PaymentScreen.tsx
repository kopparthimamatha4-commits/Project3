import React, { useState } from 'react';
import { ShineButton } from '@/components/ui/ShineButton';
import { CreditCard, Wallet, Banknote, ChevronRight, Lock } from 'lucide-react';

interface PaymentScreenProps {
    amount: number;
    onPay: () => void;
    isFailed?: boolean;
    onRetry?: () => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({ amount, onPay, isFailed = false, onRetry }) => {
    const [method, setMethod] = useState<'wallet' | 'upi' | 'card' | 'cash'>('wallet');

    // Failure State
    if (isFailed) {
        return (
            <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in shake duration-300">
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mb-4 border border-red-100 dark:border-red-900/20">
                        <Lock size={24} className="text-red-500" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Payment Failed</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-xs">
                        We couldn't process your payment.
                    </p>

                    <div className="w-full space-y-2">
                        <ShineButton
                            text="Retry Payment"
                            onClick={onRetry || onPay}
                            className="w-full py-3 shadow-md rounded-lg bg-red-600 hover:bg-red-700 from-red-500 to-red-600 shadow-red-900/10"
                        />
                        <button
                            onClick={() => { }}
                            className="w-full py-3 text-sm text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        >
                            Change Method
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in slide-in-from-bottom duration-300 font-sans transition-colors duration-300">
            <div className="p-4 pt-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-0.5">Payment</h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs mb-4">Choose payment method</p>

                {/* Amount Header - Compact */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 mb-6 flex items-center justify-between">
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Total Amount</p>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-start gap-0.5">
                        <span className="text-sm mt-1 font-bold text-slate-400 dark:text-slate-500">₹</span>
                        {amount}
                    </h1>
                </div>

                {/* Methods - Compact */}
                <div className="space-y-2">
                    {[
                        { id: 'wallet', label: 'D-Wallet', icon: Wallet, balance: '₹500.00' },
                        { id: 'upi', label: 'UPI / GPay', icon: Lock },
                        { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                        { id: 'cash', label: 'Cash', icon: Banknote },
                    ].map((m) => (
                        <button
                            key={m.id}
                            // @ts-ignore
                            onClick={() => setMethod(m.id)}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${method === m.id
                                ? 'bg-white dark:bg-slate-800 border-[#2D4A53] dark:border-teal-500 shadow-sm'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${method === m.id ? 'bg-[#2D4A53] dark:bg-teal-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                                <m.icon size={16} />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                                <p className={`text-sm font-bold ${method === m.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{m.label}</p>
                                {/* @ts-ignore */}
                                {m.balance && <p className="text-[10px] text-[#20B59A] dark:text-teal-400 font-bold">Balance: {m.balance}</p>}
                            </div>
                            {method === m.id && (
                                <div className="w-4 h-4 bg-[#2D4A53] dark:bg-teal-600 rounded-full flex items-center justify-center shrink-0">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-auto p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                {/* Breakdown - Compact */}
                <div className="mb-4 space-y-1">
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>Ride Fare</span>
                        <span>₹{amount - 25}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>Taxes & Fees</span>
                        <span>₹25.00</span>
                    </div>
                    <div className="h-px bg-slate-100 dark:bg-slate-800 my-1.5"></div>
                    <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white">
                        <span>To Pay</span>
                        <span>₹{amount}</span>
                    </div>
                </div>

                <ShineButton
                    text={`Pay ₹${amount}`}
                    onClick={onPay}
                    className="w-full rounded-xl py-3 shadow-lg shadow-emerald-900/10 text-base"
                />
            </div>
        </div>
    );
};
