
import React from 'react';
import { Bell, Search, Maximize, HelpCircle } from 'lucide-react';

export const AdminHeader: React.FC = () => {
    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between transition-all">
            {/* Left: Search Bar (Global) */}
            <div className="flex-1 max-w-xl">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for drivers, users, or trip IDs..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 focus:bg-white transition-all shadow-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                        <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-500 border border-slate-300">CTRL</kbd>
                        <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-500 border border-slate-300">K</kbd>
                    </div>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4 ml-6">
                {/* Quick Help */}
                <button className="p-2.5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors relative">
                    <HelpCircle className="w-5 h-5" />
                </button>

                {/* Notifications */}
                <button className="p-2.5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white animate-pulse"></span>
                </button>

                {/* Divider */}
                <div className="h-8 w-px bg-slate-200 mx-1"></div>

                {/* Date/Time (Optional, adds a dashboard feel) */}
                <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold text-slate-900">{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                    <p className="text-[10px] text-slate-500 font-medium">Headquarters</p>
                </div>
            </div>
        </header>
    );
};
