import React from 'react';
import { ChevronRight } from 'lucide-react';

const RecentTripItem = ({ time, amount, id }: { time: string, amount: string, id: string }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-50 last:border-none hover:bg-slate-50 transition-colors cursor-pointer">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                TR
            </div>
            <div>
                <p className="text-sm font-bold text-slate-900">Trip #{id}</p>
                <p className="text-xs text-slate-400">{time}</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">{amount}</span>
            <ChevronRight size={16} className="text-slate-300" />
        </div>
    </div>
);

export const RecentActivity = () => {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* List Items */}
            <RecentTripItem id="8932" time="Today, 2:30 PM" amount="₹145" />
            <RecentTripItem id="8931" time="Today, 1:15 PM" amount="₹320" />
            <RecentTripItem id="8930" time="Today, 11:45 AM" amount="₹210" />
            <RecentTripItem id="8929" time="Today, 10:20 AM" amount="₹180" />

            <div className="p-3 bg-gray-50 text-center border-t border-gray-100">
                <button className="text-xs font-bold text-[#1A3A86] hover:underline">VIEW FULL HISTORY</button>
            </div>
        </div>
    );
};
