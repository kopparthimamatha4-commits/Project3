import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { User, Star, Award, Shield, ChevronRight, Edit2, Mail, Phone, Car, Clock, Gift, BarChart2, FileText, Settings, X, Plus, Trash2, Zap, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';

// Dummy Data
const DRIVER_PROFILE = {
    name: "Suresh Kumar",
    phone: "+91 98765 43210",
    email: "suresh.kumar@example.com",
    joined: "Nov 2024",
    total_trips: 142,
    rating: 4.8,
    ratings_count: 112,
    acceptance_rate: "94%",
    cancellation_rate: "2%"
};

const SHIFTS_DATA = [
    { id: 1, date: "2025-01-18", start: "09:00", end: "18:00", break: 30, status: "Scheduled" },
    { id: 2, date: "2025-01-19", start: "10:00", end: "19:00", break: 30, status: "Scheduled" },
];

const INCENTIVES_DATA = {
    active: [
        { id: 1, title: "10 Rides Challenge", progress: 6, total: 10, reward: 500, expiresIn: "3h", status: "Active" }
    ],
    completed: [
        { id: 101, title: "Welcome Bonus", date: "Dec 10", reward: 200 },
        { id: 102, title: "Diwali Bonus", date: "Nov 12", reward: 1000 }
    ]
};

const PERFORMANCE_DATA = {
    acceptanceRate: 92,
    cancellationRate: 3,
    completionRate: 97,
    averageRating: 4.8
};

export default function DriverProfile() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Overview');
    const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
    const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

    // --- Tab Components ---

    const OverviewSection = () => (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            {/* Performance Highlights */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard label="Trips" value={DRIVER_PROFILE.total_trips.toString()} color="text-slate-900 dark:text-white" />
                <MetricCard label="Rating" value={DRIVER_PROFILE.rating.toString()} color="text-yellow-500" icon={<Star size={12} className="fill-current" />} />
                <MetricCard label="Acceptance" value={DRIVER_PROFILE.acceptance_rate} color="text-emerald-500" />
                <MetricCard label="Cancellation" value={DRIVER_PROFILE.cancellation_rate} color="text-red-500" />
            </div>

            {/* Recent Feedback */}
            <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Feedback</h3>
                <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:border-blue-100 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <MessageSquareIcon size={40} className="text-blue-500" />
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 italic pr-8">"Great driving, was very polite and reached on time. Car was clean."</p>
                    <div className="flex items-center gap-1 mt-3">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-current" />)}
                        </div>
                        <span className="text-xs text-slate-400 font-bold ml-2">- Rahul, Yesterday</span>
                    </div>
                </div>
            </div>
        </div>
    );

    const ShiftsSection = () => (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex justify-between items-center bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-900/40">
                <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Shift Schedule</h3>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Plan your week ahead</p>
                </div>
                <Button onClick={() => setIsShiftModalOpen(true)} size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md">
                    <Plus size={16} className="mr-1" /> Add Shift
                </Button>
            </div>

            <div className="space-y-4">
                {SHIFTS_DATA.map(shift => (
                    <div key={shift.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between group hover:border-indigo-100 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 p-3 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                <Clock size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white">{shift.date}</p>
                                <p className="text-xs text-slate-500 font-bold mt-0.5">{shift.start} - {shift.end}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">Scheduled</span>
                            <button className="text-slate-300 hover:text-red-500 p-2 transition-colors"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const IncentivesSection = () => (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            {/* Active */}
            <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 pl-1">Active Quests</h3>
                {INCENTIVES_DATA.active.map(quest => (
                    <div key={quest.id} className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl mb-4 transform hover:scale-[1.02] transition-transform duration-300">
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <h4 className="text-xl font-black">{quest.title}</h4>
                                <p className="text-indigo-100 text-sm mt-1 font-medium">Get <span className="text-yellow-300 font-bold">₹{quest.reward}</span> bonus!</p>
                            </div>
                            <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm">
                                <Clock size={12} className="text-yellow-300" /> {quest.expiresIn} Left
                            </div>
                        </div>
                        <div className="mt-8 relative z-10">
                            <div className="flex justify-between text-xs font-bold mb-2 opacity-90">
                                <span>Progress</span>
                                <span>{quest.progress}/{quest.total} Rides</span>
                            </div>
                            <div className="bg-black/20 h-2.5 rounded-full overflow-hidden backdrop-blur-sm">
                                <div className="bg-white h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ width: `${(quest.progress / quest.total) * 100}%` }}></div>
                            </div>
                        </div>
                        <Gift className="absolute bottom-0 right-0 opacity-10 transform translate-y-1/4 translate-x-1/4 rotate-12" size={120} />
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    </div>
                ))}
            </div>

            {/* Completed */}
            <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 pl-1">History</h3>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                    {INCENTIVES_DATA.completed.map(item => (
                        <div key={item.id} className="p-4 border-b border-slate-50 dark:border-slate-800 last:border-0 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                                    <CheckCircle size={14} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                                    <p className="text-[10px] text-slate-400 font-bold">{item.date}</p>
                                </div>
                            </div>
                            <span className="font-black text-emerald-600 text-sm">+ ₹{item.reward}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const PerformanceSection = () => (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            <div className="grid grid-cols-2 gap-4">
                <ScoreCard label="Acceptance Rate" value={`${PERFORMANCE_DATA.acceptanceRate}%`} color="text-emerald-500" trend="Good" trendUp={true} />
                <ScoreCard label="Cancellation Rate" value={`${PERFORMANCE_DATA.cancellationRate}%`} color="text-red-500" trend="Low" trendUp={false} />
                <ScoreCard label="Completion Rate" value={`${PERFORMANCE_DATA.completionRate}%`} color="text-blue-500" trend="Excellent" trendUp={true} />
                <ScoreCard label="Avg Rating" value={PERFORMANCE_DATA.averageRating.toString()} color="text-yellow-500" trend="Stable" icon={<Star size={14} className="fill-current" />} />
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/10 p-5 rounded-2xl border border-orange-100 dark:border-orange-900/30 flex items-center gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <TrendingUp size={80} className="text-orange-500" />
                </div>
                <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center shrink-0 z-10">
                    <Zap size={24} className="fill-current" />
                </div>
                <div className="relative z-10">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pro Tip</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed font-medium">Accepting rides during peak hours (8 AM - 11 AM) can boost your earnings by up to <strong>20%</strong>.</p>
                </div>
            </div>
        </div>
    );


    return (
        <DriverLayout>
            <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-6">

                {/* 1. Profile Header Card */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 dark:bg-slate-800/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div className="relative group cursor-pointer" onClick={() => setIsEditProfileOpen(true)}>
                            <div className="w-28 h-28 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-4xl font-bold text-slate-500 border-4 border-white dark:border-slate-800 shadow-2xl overflow-hidden">
                                {/* Fallback Initials */}
                                SK
                            </div>
                            <div className="absolute bottom-0 right-1 p-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                                <Edit2 size={14} />
                            </div>
                        </div>

                        <div className="text-center md:text-left flex-1 w-full">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{DRIVER_PROFILE.name}</h1>
                                    <p className="text-sm text-slate-500 font-bold mt-1 flex items-center justify-center md:justify-start gap-2">
                                        <Award size={14} className="text-emerald-500" />
                                        Gold Partner • Joined {DRIVER_PROFILE.joined}
                                    </p>
                                </div>
                                <div className="flex items-center gap-1.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-2 rounded-full shadow-lg self-center md:self-start">
                                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                                    <span className="text-base font-black">{DRIVER_PROFILE.rating}</span>
                                    <span className="text-xs font-medium opacity-60 ml-0.5">({DRIVER_PROFILE.ratings_count})</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6">
                                <ContactBadge icon={Phone} text={DRIVER_PROFILE.phone} />
                                <ContactBadge icon={Mail} text={DRIVER_PROFILE.email} />
                                <ContactBadge icon={Car} text="TS09 EH 5521" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Navigation Tabs */}
                <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0">
                    {['Overview', 'Shifts', 'Incentives', 'Performance', 'Documents', 'Settings'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => {
                                if (tab === 'Documents') router.push('/driver/documents');
                                else if (tab === 'Settings') router.push('/driver/settings');
                                else setActiveTab(tab);
                            }}
                            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wide whitespace-nowrap transition-all duration-300 ${activeTab === tab
                                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg scale-105'
                                : 'bg-white dark:bg-slate-900 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* 3. Tab Content Area */}
                <div className="min-h-[400px]">
                    {activeTab === 'Overview' && <OverviewSection />}
                    {activeTab === 'Shifts' && <ShiftsSection />}
                    {activeTab === 'Incentives' && <IncentivesSection />}
                    {activeTab === 'Performance' && <PerformanceSection />}
                </div>

                {/* Create Shift Modal */}
                {isShiftModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-black text-slate-900 dark:text-white">Create Shift</h3>
                                <button onClick={() => setIsShiftModalOpen(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 hover:text-red-500"><X size={20} /></button>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Date</label>
                                    <input type="date" className="w-full bg-slate-50 dark:bg-slate-800 border-0 rounded-xl p-4 text-sm font-bold focus:ring-2 ring-indigo-500 outline-none" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Start</label>
                                        <input type="time" className="w-full bg-slate-50 dark:bg-slate-800 border-0 rounded-xl p-4 text-sm font-bold focus:ring-2 ring-indigo-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">End</label>
                                        <input type="time" className="w-full bg-slate-50 dark:bg-slate-800 border-0 rounded-xl p-4 text-sm font-bold focus:ring-2 ring-indigo-500 outline-none" />
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <ShineButton
                                        text="CONFIRM SHIFT"
                                        onClick={() => setIsShiftModalOpen(false)}
                                        className="w-full h-12 rounded-xl font-bold tracking-normal"
                                        bgColor="bg-indigo-600"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Mock Edit Profile Modal */}
                {isEditProfileOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-8 shadow-2xl text-center">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Edit Profile</h3>
                            <p className="text-sm text-slate-500 mb-6">Contact support to update your sensitive information.</p>
                            <ShineButton
                                text="CLOSE"
                                onClick={() => setIsEditProfileOpen(false)}
                                className="w-full h-12 rounded-xl font-bold tracking-normal"
                                bgColor="bg-slate-900 dark:bg-white dark:text-slate-900"
                            />
                        </div>
                    </div>
                )}

            </div>
        </DriverLayout>
    );
}

// Helper Components
const MetricCard = ({ label, value, color, icon }: any) => (
    <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl text-center border border-slate-100 dark:border-slate-800 shadow-sm hover:border-slate-200 dark:hover:border-slate-700 transition-colors cursor-default">
        <div className={`text-2xl font-black ${color} flex items-center justify-center gap-1.5`}>
            {icon} {value}
        </div>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">{label}</p>
    </div>
);

const ScoreCard = ({ label, value, color, trend, icon, trendUp }: any) => (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <div className="flex items-center gap-2 my-2">
            {icon}
            <p className={`text-3xl font-black ${color}`}>{value}</p>
        </div>
        <div className="flex items-center gap-1">
            {trendUp !== undefined && (
                <div className={`p-0.5 rounded-full ${trendUp ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                    {trendUp ? <TrendingUp size={10} /> : <TrendingUp size={10} className="rotate-180" />}
                </div>
            )}
            <span className="text-[10px] font-bold text-slate-500">{trend}</span>
        </div>
    </div>
);

const ContactBadge = ({ icon: Icon, text }: any) => (
    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300">
        <Icon size={14} />
        <span>{text}</span>
    </div>
);

const MessageSquareIcon = (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
)
