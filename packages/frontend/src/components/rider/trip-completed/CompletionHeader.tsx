import React from 'react';
import { Check } from 'lucide-react';

// Brand Colors (using constants to ensure consistency if reused)
const COLORS = {
    deepBlue: '#1A3A86',
    tealGreen: '#20B59A',
    textGray: '#6B7280',
};

export const CompletionHeader = () => {
    return (
        <div className="flex flex-col items-center justify-center mb-8">
            <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg"
                style={{ backgroundColor: 'rgba(32, 181, 154, 0.2)' }}
            >
                <div
                    className="w-14 h-14 rounded-full flex items-center justify-center shadow-md animate-bounce"
                    style={{ backgroundColor: COLORS.tealGreen }}
                >
                    <Check className="w-8 h-8 text-white stroke-[3]" />
                </div>
            </div>
            <h1 className="text-2xl font-bold tracking-tight mb-1" style={{ color: COLORS.deepBlue }}>
                Trip Completed
            </h1>
            <p className="text-sm font-medium" style={{ color: COLORS.textGray }}>
                You arrived at your destination
            </p>
        </div>
    );
};
