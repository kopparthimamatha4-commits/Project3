import React from 'react';
import { IndianRupee, MapPin, Clock, TrendingUp, Star, Users, Zap, Target, Power } from 'lucide-react';

interface DriverHomeStatsProps {
    earnings: { today: number; week: number; month: number };
    trips: { today: number; week: number; total: number };
    rating: number;
    onlineHours: number;
    isOnline: boolean;
    onToggleOnline: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const DriverHomeStats: React.FC<DriverHomeStatsProps> = ({
    earnings, trips, rating, onlineHours, isOnline, onToggleOnline
}) => {
    return (
        <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 via-slate-50 to-emerald-50/20 dark:from-slate-950 dark:via-slate-950 dark:to-emerald-950/20 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header with Iconic Online/Offline Toggle */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">
                            Welcome Back! 👋
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 font-medium text-sm">
                            {isOnline ? "You're online now" : "You're offline"}
                        </p>
                    </div>


                    {/* Online/Offline Slide Toggle */}
                    <label className="relative inline-block cursor-pointer">
                        <input
                            type="checkbox"
                            checked={isOnline}
                            onChange={onToggleOnline}
                            className="appearance-none h-8 w-14 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full relative cursor-pointer transition-all duration-300
                            before:content-[''] before:block before:h-6 before:w-6 before:absolute before:top-1/2 before:-translate-y-1/2 before:rounded-full
                            before:bg-red-600 before:transition-all before:duration-300 before:ease-in-out
                            before:left-[0.15rem]
                            checked:before:bg-emerald-700 checked:before:left-[calc(100%-1.5rem-0.15rem)]"
                            title={isOnline ? 'Go Offline' : 'Go Online'}
                        />
                    </label>
                </div>

                {/* Today's Earnings - Thin Colored Border Instead of Shadow */}
                <div className="relative overflow-hidden bg-gradient-to-br from-emerald-700 to-emerald-800 dark:from-emerald-800 dark:to-emerald-900 p-8 text-white border-2 border-emerald-600 dark:border-emerald-700">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest mb-3">Today's Earnings</p>
                                <h2 className="text-6xl font-black tracking-tight text-white">₹{earnings.today}</h2>
                            </div>
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                                <IndianRupee size={28} className="text-white" strokeWidth={2.5} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/20">
                                <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-wider mb-1.5">Week</p>
                                <p className="text-2xl font-black text-white">₹{earnings.week}</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/20">
                                <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-wider mb-1.5">Month</p>
                                <p className="text-2xl font-black text-white">₹{earnings.month}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid - White Glassmorphism with Emerald Borders */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { icon: MapPin, label: 'Today', value: trips.today, sub: `${trips.week} this week`, badge: <TrendingUp size={14} className="text-green-500" /> },
                        { icon: Star, label: 'Rating', value: rating, sub: `${trips.total} trips`, badge: <span className="text-[10px] font-black text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1">TOP</span> },
                        { icon: Clock, label: 'Online', value: `${onlineHours}h`, sub: 'Today', badge: <Zap size={14} className="text-emerald-500" /> },
                        { icon: Target, label: 'Total', value: trips.total, sub: 'All time', badge: <Users size={14} className="text-emerald-500" /> }
                    ].map((stat, i) => (
                        <div key={i} className="group relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-2 border-emerald-700 dark:border-emerald-700 p-6 hover:bg-white/90 dark:hover:bg-slate-900/90 transition-all">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-11 h-11 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center group-hover:scale-110 transition-transform border border-emerald-700 dark:border-emerald-700">
                                        <stat.icon size={20} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    {stat.badge}
                                </div>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-2">{stat.label}</p>
                                <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stat.value}</p>
                                <p className="text-xs text-slate-400 font-medium">{stat.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Performance & Tips - Thin Borders */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="relative overflow-hidden bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-2 border-slate-200 dark:border-slate-800 p-6">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <TrendingUp size={16} className="text-emerald-600" />Weekly Performance
                        </h3>
                        {[{ label: 'Acceptance', value: 94, color: 'emerald' }, { label: 'Completion', value: 98, color: 'blue' }].map((metric, i) => (
                            <div key={i} className="mb-3 last:mb-0">
                                <div className="flex justify-between mb-1">
                                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">{metric.label} Rate</span>
                                    <span className="text-sm font-black text-slate-900 dark:text-white">{metric.value}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 overflow-hidden border border-slate-300 dark:border-slate-700">
                                    <div className={`h-full bg-gradient-to-r from-${metric.color}-500 to-${metric.color}-600`} style={{ width: `${metric.value}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-900/10 dark:to-emerald-900/5 backdrop-blur-xl border-2 border-emerald-200 dark:border-emerald-900/30 p-6">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Zap size={16} className="text-emerald-600" />Maximize Earnings
                        </h3>
                        {['Peak: 8-10 AM, 6-9 PM', 'Hotspots: Hitech City, Gachibowli', 'Keep 4.8+ rating'].map((tip, i) => (
                            <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                                <div className="w-6 h-6 bg-emerald-700 text-white flex items-center justify-center shrink-0 font-black text-xs border border-emerald-600">{i + 1}</div>
                                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{tip}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status Message - Thin Border */}
                <div className={`relative overflow-hidden bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-2 p-8 text-center ${isOnline ? 'border-emerald-200 dark:border-emerald-900/30' : 'border-slate-200 dark:border-slate-800'
                    }`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${isOnline ? 'from-emerald-500/5' : 'from-slate-500/5'} to-transparent`}></div>
                    <div className="relative z-10">
                        <div className={`w-16 h-16 flex items-center justify-center mx-auto mb-4 border-2 ${isOnline ? 'bg-emerald-100 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-900/50 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                            }`}>
                            {isOnline ? <MapPin size={32} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} /> : <Power size={32} className="text-slate-400" strokeWidth={2.5} />}
                        </div>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                            {isOnline ? 'Ready for Rides' : "You're Offline"}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium max-w-md mx-auto">
                            {isOnline ? "You're online and visible to nearby riders. New ride requests will appear here." : 'Go online to start receiving ride requests and earning'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
