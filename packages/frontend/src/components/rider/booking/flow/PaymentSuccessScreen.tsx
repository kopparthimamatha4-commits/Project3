
import React from 'react';
import { Check } from 'lucide-react';
import { ShineButton } from '@/components/ui/ShineButton';

interface PaymentSuccessScreenProps {
    amount: number;
    onContinue: () => void;
}

export const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = ({ amount, onContinue }) => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-300 font-sans">
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">

                <div className="w-20 h-20 bg-green-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center mb-6 animate-[bounce_0.5s_ease-out_1]">
                    <Check size={40} className="text-green-600 dark:text-teal-400 stroke-[3]" />
                </div>

                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Payment Successful!</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
                    You have paid <span className="font-bold text-slate-900 dark:text-white">₹{amount}</span>
                </p>

                <div className="w-full max-w-xs bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm mb-8">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Transaction ID</span>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">TXN-{Math.floor(Math.random() * 100000)}</span>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <ShineButton
                    text="Rate Your Ride"
                    onClick={onContinue}
                    className="w-full rounded-xl py-3 shadow-lg shadow-emerald-900/10"
                />
            </div>
        </div>
    );
};
