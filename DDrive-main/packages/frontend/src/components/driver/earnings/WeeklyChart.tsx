import React from 'react';

const COLORS = {
    deepBlue: '#1A3A86',
    tealGreen: '#20B59A',
    gray: '#E5E7EB',
};

// Mock data for the chart bars
const WEEK_DATA = [
    { day: 'M', value: 40, label: 'Mon' },
    { day: 'T', value: 65, label: 'Tue' },
    { day: 'W', value: 45, label: 'Wed' },
    { day: 'T', value: 85, label: 'Thu' },
    { day: 'F', value: 100, label: 'Fri' },
    { day: 'S', value: 30, label: 'Sat' },
    { day: 'S', value: 20, label: 'Sun' },
];

export const WeeklyChart = () => {
    return (
        <div className="w-full bg-white p-5 rounded-2xl border border-gray-100 mb-4 animate-[fadeIn_0.6s_ease-out_forwards]">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Weekly Summary</h3>
                    <p className="text-xl font-bold text-[#1A3A86]">₹8,450</p>
                </div>
                <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-md">Mar 10-16</span>
            </div>

            <div className="flex items-end justify-between h-32 gap-3">
                {WEEK_DATA.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer">
                        <div className="w-full h-full flex items-end relative">
                            <div
                                className="w-full rounded-lg transition-all duration-300 group-hover:opacity-80 relative"
                                style={{
                                    height: '0%',
                                    animation: `growHeight 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards ${index * 50}ms`,
                                    backgroundColor: item.value === 100 ? COLORS.deepBlue : (item.value > 50 ? COLORS.tealGreen : '#F3F4F6')
                                }}
                            >
                                <style dangerouslySetInnerHTML={{
                                    __html: `
                                    @keyframes growHeight {
                                        from { height: 0%; }
                                        to { height: ${item.value}%; }
                                    }
                                `}} />
                            </div>
                            {/* Floating Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1A3A86] text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-lg pointer-events-none">
                                ₹{item.value * 15}
                            </div>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 group-hover:text-[#1A3A86] transition-colors">{item.day}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
