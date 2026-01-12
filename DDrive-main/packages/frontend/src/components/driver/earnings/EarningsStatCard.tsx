import React from 'react';

interface EarningsStatCardProps {
    icon: React.ComponentType<{ size?: number, className?: string }>;
    label: string;
    value: string;
    subValue?: string;
    onClick?: () => void;
    variant?: 'default' | 'compact' | 'highlight';
}

export const EarningsStatCard = ({ icon: Icon, label, value, subValue, onClick, variant = 'default' }: EarningsStatCardProps) => {
    // Styles for different variants
    const isCompact = variant === 'compact';
    const isHighlight = variant === 'highlight';

    const containerClasses = `
        w-full p-5 rounded-2xl border transition-all active:scale-[0.99]
        ${isHighlight
            ? 'bg-blue-50/50 border-blue-100'
            : 'bg-white border-gray-100 shadow-sm'}
        ${onClick ? 'cursor-pointer hover:shadow-md' : ''}
        ${isCompact ? 'flex flex-col items-start gap-3 h-full' : 'flex items-center justify-between mb-3'}
    `;

    return (
        <div onClick={onClick} className={containerClasses.trim().replace(/\s+/g, ' ')}>
            <div className={`flex ${isCompact ? 'flex-col items-start gap-4' : 'items-center gap-5'}`}>
                <div className={`flex-shrink-0 ${isHighlight ? 'text-[#1A3A86]' : ''}`}>
                    <Icon size={isCompact ? 40 : 48} />
                </div>
                <div>
                    <h3 className={`${isCompact ? 'text-2xl' : 'text-xl'} font-extrabold text-[#111827] leading-none mb-1`}>
                        {value}
                    </h3>
                    <p className={`text-xs font-bold uppercase tracking-wider ${isHighlight ? 'text-[#1A3A86]/70' : 'text-gray-400'}`}>
                        {label}
                    </p>
                </div>
            </div>

            {subValue && !isCompact && (
                <div className={`${isHighlight ? 'bg-[#1A3A86] text-white' : 'bg-[#20B59A]/10 text-[#20B59A]'} px-3 py-1.5 rounded-full`}>
                    <span className="text-xs font-bold">{subValue}</span>
                </div>
            )}
        </div>
    );
};
