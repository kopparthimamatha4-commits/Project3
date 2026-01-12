import React, { useState } from 'react';
import { FaCreditCard, FaMoneyBillWave, FaQrcode, FaChevronRight, FaCheckCircle, FaRupeeSign } from 'react-icons/fa';

interface MobilePaymentProps {
    amount: string;
    onPaymentComplete: () => void;
}

export const MobilePayment: React.FC<MobilePaymentProps> = ({ amount, onPaymentComplete }) => {
    const [selectedMethod, setSelectedMethod] = useState<'upi' | 'cash' | 'card'>('upi');
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePay = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            onPaymentComplete();
        }, 2000);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 relative p-6">
            <h1 className="text-xl font-bold text-slate-900 mb-6">Payment</h1>

            {/* Fare Summary */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6 text-center">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Total Fare</p>
                <div className="text-4xl font-bold text-slate-900 flex items-center justify-center gap-1">
                    <span className="text-2xl text-slate-400">₹</span>{amount}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between text-xs text-slate-500">
                    <span>Base Fare</span>
                    <span>₹{(parseInt(amount) * 0.8).toFixed(0)}</span>
                </div>
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>Taxes & Fees</span>
                    <span>₹{(parseInt(amount) * 0.2).toFixed(0)}</span>
                </div>
            </div>

            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Select Payment Method</h3>

            <div className="space-y-3 mb-auto">
                <button
                    onClick={() => setSelectedMethod('upi')}
                    className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${selectedMethod === 'upi' ? 'bg-white border-slate-900 shadow-md ring-1 ring-slate-900' : 'bg-white border-slate-100 text-slate-400'}`}
                >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedMethod === 'upi' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50'}`}>
                        <FaQrcode size={18} />
                    </div>
                    <div className="flex-1 text-left">
                        <div className={`text-sm font-bold ${selectedMethod === 'upi' ? 'text-slate-900' : 'text-slate-500'}`}>UPI / GPay / PhonePe</div>
                        <div className="text-[10px] text-slate-400">Instant transfer</div>
                    </div>
                    {selectedMethod === 'upi' && <FaCheckCircle className="text-slate-900" />}
                </button>

                <button
                    onClick={() => setSelectedMethod('cash')}
                    className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${selectedMethod === 'cash' ? 'bg-white border-slate-900 shadow-md ring-1 ring-slate-900' : 'bg-white border-slate-100 text-slate-400'}`}
                >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedMethod === 'cash' ? 'bg-green-50 text-green-600' : 'bg-slate-50'}`}>
                        <FaMoneyBillWave size={18} />
                    </div>
                    <div className="flex-1 text-left">
                        <div className={`text-sm font-bold ${selectedMethod === 'cash' ? 'text-slate-900' : 'text-slate-500'}`}>Cash</div>
                        <div className="text-[10px] text-slate-400">Pay directly to driver</div>
                    </div>
                    {selectedMethod === 'cash' && <FaCheckCircle className="text-slate-900" />}
                </button>

                <button
                    onClick={() => setSelectedMethod('card')}
                    className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${selectedMethod === 'card' ? 'bg-white border-slate-900 shadow-md ring-1 ring-slate-900' : 'bg-white border-slate-100 text-slate-400'}`}
                >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedMethod === 'card' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50'}`}>
                        <FaCreditCard size={18} />
                    </div>
                    <div className="flex-1 text-left">
                        <div className={`text-sm font-bold ${selectedMethod === 'card' ? 'text-slate-900' : 'text-slate-500'}`}>Credit / Debit Card</div>
                        <div className="text-[10px] text-slate-400">**** 8821</div>
                    </div>
                    {selectedMethod === 'card' && <FaCheckCircle className="text-slate-900" />}
                </button>
            </div>

            <button
                onClick={handlePay}
                disabled={isProcessing}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-sm shadow-xl active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
            >
                {isProcessing ? (
                    'Processing...'
                ) : (
                    <>Pay ₹{amount} <FaChevronRight size={10} /></>
                )}
            </button>
        </div>
    );
};
