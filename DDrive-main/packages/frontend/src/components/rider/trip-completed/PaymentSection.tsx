import React from 'react';
import { CreditCard, Download } from 'lucide-react';

const COLORS = {
    deepBlue: '#1A3A86',
};

interface PaymentSectionProps {
    method: string;
    onDownloadReceipt?: () => void;
}

export const PaymentSection = ({ method, onDownloadReceipt }: PaymentSectionProps) => {
    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 flex items-center justify-center gap-4 flex-wrap sm:justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-600">
                    <CreditCard size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">Payment Method</p>
                    <p className="text-sm font-bold text-gray-900">{method}</p>
                </div>
            </div>
            <button
                className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-colors hover:bg-gray-50"
                style={{ color: COLORS.deepBlue }}
                onClick={onDownloadReceipt}
            >
                <Download size={14} />
                Receipt
            </button>
        </div>
    );
};
