import React from 'react';
import { Clock, MapPin, ChevronRight, CreditCard, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FareItem {
    label: string;
    amount: number;
    isDiscount?: boolean;
}

interface FareDetails {
    distanceKm: number;
    durationMin: number;
    baseFare: number;
    taxes: number;
    lineItems?: FareItem[];
    total: number;
    currency?: string;
}

interface FareEstimateCardProps {
    estimate: FareDetails;
    paymentMethod?: {
        type: 'cash' | 'card' | 'wallet';
        label: string;
        subLabel?: string;
    };
    onPaymentMethodClick?: () => void;
    onProceed?: () => void;
    className?: string;
}

export const FareEstimateCard: React.FC<FareEstimateCardProps> = ({
    estimate,
    paymentMethod,
    onPaymentMethodClick,
    onProceed,
    className = ''
}) => {
    // Default items if lineItems not provided
    const displayItems = estimate.lineItems || [
        { label: 'Base Fare', amount: estimate.baseFare },
        { label: 'Taxes & Fees', amount: estimate.taxes },
    ];
    return (
        <div className={`bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col ${className}`}>

            {/* Header / Route Stats - Color Coded */}
            <div className="flex flex-row">
                {/* Distance Section */}
                <div className="flex-1 bg-blue-50 p-4 flex flex-col items-center justify-center border-r border-blue-100 group hover:bg-blue-100 transition-colors">
                    <div className="p-2.5 bg-white rounded-full text-[#1A3A86] mb-2 shadow-sm group-hover:scale-110 transition-transform">
                        <MapPin size={20} fill="currentColor" className="opacity-90" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Distance</span>
                    <span className="font-black text-lg text-slate-900">{estimate.distanceKm} km</span>
                </div>

                {/* Time Section */}
                <div className="flex-1 bg-amber-50 p-4 flex flex-col items-center justify-center group hover:bg-amber-100 transition-colors">
                    <div className="p-2.5 bg-white rounded-full text-amber-600 mb-2 shadow-sm group-hover:scale-110 transition-transform">
                        <Clock size={20} className="stroke-[2.5px]" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Time</span>
                    <span className="font-black text-lg text-slate-900">{estimate.durationMin} min</span>
                </div>
            </div>

            {/* Fare Breakdown */}
            <div className="p-6 space-y-5 relative bg-white">
                {/* Ticket Decor */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-2 bg-slate-100 rounded-b-full opacity-50" />

                <div className="space-y-3">
                    {displayItems.map((item, index) => (
                        <div key={index} className="flex justify-between items-center group">
                            <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">{item.label}</span>
                            <span className={`font-bold ${item.isDiscount ? 'text-green-600' : 'text-slate-800'}`}>
                                {item.isDiscount ? '-' : ''}₹{item.amount.toFixed(2)}
                            </span>
                        </div>
                    ))}
                    <div className="w-full h-px bg-slate-100 my-2"></div>
                    <div className="flex justify-between items-center pt-1">
                        <span className="text-lg font-bold text-slate-900">Total</span>
                        <span className="text-2xl font-black text-[#1A3A86]">₹{estimate.total.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* Payment & Action */}
            <div className="p-6 pt-0 space-y-4 bg-white mt-auto">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-slate-100"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-white px-2 text-xs text-slate-400 font-bold uppercase tracking-wider">Payment</span>
                    </div>
                </div>

                <button
                    onClick={onPaymentMethodClick}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-[#1A3A86] bg-[#1A3A86] text-white hover:bg-[#152e6b] hover:shadow-lg transition-all duration-200 group active:scale-[0.99]"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-xl shadow-sm border border-white/20 group-hover:bg-white/20 transition-all">
                            {paymentMethod?.type === 'cash' ? (
                                <Banknote size={24} className="text-white" />
                            ) : (
                                <CreditCard size={24} className="text-white" />
                            )}
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="font-bold text-white text-base">
                                {paymentMethod ? paymentMethod.label : 'Choose Payment Method'}
                            </span>
                            <span className="text-xs text-blue-200 font-medium">
                                {paymentMethod?.subLabel || 'Tap to select'}
                            </span>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-blue-200 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </button>

                <Button
                    onClick={onProceed}
                    className="w-full bg-[#1A3A86] hover:bg-[#152e6b] text-white py-6 rounded-xl font-bold text-lg tracking-wide shadow-xl shadow-blue-900/20 hover:shadow-2xl hover:shadow-blue-900/40 active:scale-[0.98] transition-all"
                >
                    Proceed
                </Button>
            </div>
        </div>
    );
};
