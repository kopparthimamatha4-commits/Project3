import React from 'react';

interface FareItem {
    label: string;
    value: string | number;
}

interface FareCardProps {
    items: FareItem[];
    total: string | number;
    totalLabel?: string;
    className?: string;
}

export const FareCard: React.FC<FareCardProps> = ({
    items,
    total,
    totalLabel = 'Total',
    className = ''
}) => {
    return (
        <div className={`bg-white p-5 rounded-2xl shadow-sm border border-slate-100 ${className}`}>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm text-slate-600">
                        <span>{item.label}</span>
                        <span className="font-medium">
                            {typeof item.value === 'number' ? `₹${item.value}` : item.value}
                        </span>
                    </div>
                ))}
                <div className="my-3 border-t border-slate-100"></div>
                <div className="flex justify-between items-center text-slate-900">
                    <span className="font-bold">{totalLabel}</span>
                    <span className="text-xl font-black">
                        {typeof total === 'number' ? `₹${total}` : total}
                    </span>
                </div>
            </div>
        </div>
    );
};
