import React, { useState } from 'react';
<<<<<<< HEAD
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    X,
    ChevronRight,
    Clock,
    Check,
    Wallet,
    Car,
    Users,
    FileClock
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';

// --- Mock Data ---

const revenueData = [
    { name: 'Mon', value: 4000, trips: 120 },
    { name: 'Tue', value: 3000, trips: 98 },
    { name: 'Wed', value: 2000, trips: 75 },
    { name: 'Thu', value: 2780, trips: 105 },
    { name: 'Fri', value: 1890, trips: 60 },
    { name: 'Sat', value: 2390, trips: 90 },
    { name: 'Sun', value: 3490, trips: 110 },
];

const weeklyData = [
    { name: 'Week 1', value: 15400, trips: 450 },
    { name: 'Week 2', value: 18200, trips: 520 },
    { name: 'Week 3', value: 16800, trips: 480 },
    { name: 'Week 4', value: 21500, trips: 620 },
];

const monthlyData = [
    { name: 'Jan', value: 65000, trips: 1800 },
    { name: 'Feb', value: 58000, trips: 1600 },
    { name: 'Mar', value: 72000, trips: 2100 },
    { name: 'Apr', value: 68000, trips: 1950 },
    { name: 'May', value: 85000, trips: 2400 },
    { name: 'Jun', value: 92000, trips: 2800 },
];

const activityData = [
    { time: '10:42 AM', user: 'Alice Johnson', action: 'Requested a ride', status: 'pending' },
    { time: '10:30 AM', user: 'Mike Ross', action: 'Completed trip #BK-2023', status: 'completed' },
    { time: '10:15 AM', user: 'Sarah Lee', action: 'Driver document verified', status: 'success' },
    { time: '09:50 AM', user: 'John Doe', action: 'Cancelled trip #BK-2022', status: 'cancelled' },
    { time: '09:15 AM', user: 'Robert Chen', action: 'Withdrew earnings', status: 'success' },
    { time: '08:45 AM', user: 'Emily Davis', action: 'Updated profile picture', status: 'success' },
    { time: '08:30 AM', user: 'New Driver', action: 'Registered new account', status: 'pending' },
    { time: 'Yesterday', user: 'Admin System', action: 'Weekly backup completed', status: 'success' },
    { time: 'Yesterday', user: 'Support Team', action: 'Resolved ticket #9981', status: 'completed' },
    { time: 'Yesterday', user: 'Michael Brown', action: 'Reported an issue', status: 'pending' },
];

const userStatsData = [
    { type: 'Riders', count: '42,500', growth: '+12%', color: 'bg-purple-50 text-purple-600', icon: Users },
    { type: 'Drivers', count: '2,700', growth: '+5%', color: 'bg-indigo-50 text-indigo-600', icon: Car },
];

const pendingApprovalsData = [
    { id: 1, name: 'David Wilson', type: 'Driver Application', date: '2 mins ago', avatar: 'https://i.pravatar.cc/150?u=david' },
    { id: 2, name: 'Susan Clark', type: 'Vehicle Document', date: '15 mins ago', avatar: 'https://i.pravatar.cc/150?u=susan' },
    { id: 3, name: 'James Lewis', type: 'Driver Application', date: '1 hour ago', avatar: 'https://i.pravatar.cc/150?u=james' },
    { id: 4, name: 'Robert Fox', type: 'Identity Verification', date: '2 hours ago', avatar: 'https://i.pravatar.cc/150?u=robert' },
    { id: 5, name: 'Mary Jane', type: 'Driver Application', date: '3 hours ago', avatar: 'https://i.pravatar.cc/150?u=mary' },
    { id: 6, name: 'Kevin Hart', type: 'Vehicle Registration', date: '4 hours ago', avatar: 'https://i.pravatar.cc/150?u=kevin' },
];

// --- Enhanced Components ---

const StatCard = ({ title, value, trend, trendValue, icon: Icon, colorClass, bgClass, onClick, isSelected }: any) => {
    const isPositive = trend === 'up';

    return (
        <div
            onClick={onClick}
            className={`
                relative overflow-hidden cursor-pointer transition-all duration-300
                p-6 rounded-2xl border shadow-sm group
                ${bgClass || 'bg-white dark:bg-slate-900'}
                ${isSelected ? 'ring-2 ring-blue-500 border-transparent shadow-md transform scale-[1.02]' : 'border-slate-100 dark:border-slate-800 hover:shadow-md'}
            `}
        >


            <div className="flex justify-between items-start mb-4 relative z-10">
                {/* Icon without background container, using React icons explicitly */}
                <div className={`transition-colors duration-300 ${isSelected ? 'text-blue-600' : colorClass}`}>
                    <Icon className="w-8 h-8" />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full shadow-sm border border-white/50 ${isPositive ? 'bg-white/60 text-emerald-700 backdrop-blur-sm' : 'bg-white/60 text-red-700 backdrop-blur-sm'}`}>
                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {trendValue}
                    </div>
                )}
            </div>
            <div className="relative z-10">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1 transition-colors">{title}</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</h3>
            </div>
        </div>
    );
};

// ... Chart component ...

const EnhancedChart = ({ data }: { data: any[] }) => {
    return (
        <div className="h-[320px] w-full" style={{ width: '100%', height: '320px' }}>
            <ResponsiveContainer width="99%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                        tickFormatter={(value) => `₹${value}`}
                    />
                    <Tooltip
                        cursor={{ stroke: '#64748b', strokeWidth: 1, strokeDasharray: '4 4' }}
                        content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800">
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{label}</p>
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                                <p className="text-sm font-bold text-slate-800 dark:text-white">
                                                    Revenue: <span className="text-blue-600">₹{payload[0].value}</span>
                                                </p>
                                            </div>
                                            {payload[1] && (
                                                <div className="flex items-center gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                    <p className="text-sm font-bold text-slate-800 dark:text-white">
                                                        Active Trips: <span className="text-emerald-600">{payload[1].value}</span>
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                        activeDot={{ r: 6, strokeWidth: 0, fill: '#2563eb' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

// Modal for card details
const DetailModal = ({ isOpen, onClose, title, type }: any) => {
    const router = useRouter();
    const [showAllApprovals, setShowAllApprovals] = useState(false);
    const [approvalStatuses, setApprovalStatuses] = useState<Record<number, string>>({});

    if (!isOpen) return null;

    const handleApprove = (id: number) => {
        setApprovalStatuses(prev => ({ ...prev, [id]: 'approved' }));
    };

    const handleReject = (id: number) => {
        setApprovalStatuses(prev => ({ ...prev, [id]: 'rejected' }));
    };

    let content;
    switch (type) {
        case 'revenue':
            content = (
                <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl flex justify-between items-center">
                        <div>
                            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Net Income</p>
                            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">₹6,24,100</p>
                        </div>
                        <div className="h-8 w-px bg-blue-200 dark:bg-blue-700"></div>
                        <div>
                            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Payouts</p>
                            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">₹2,21,130</p>
                        </div>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                        <p>Detailed breakdown of daily revenue streams and driver payouts.</p>
                        <ul className="mt-2 space-y-2">
                            <li className="flex justify-between"><span>Ride Commission</span> <span className="font-bold text-slate-700 dark:text-slate-200">₹12,400</span></li>
                            <li className="flex justify-between"><span>Surge Pricing</span> <span className="font-bold text-slate-700 dark:text-slate-200">₹3,200</span></li>
                        </ul>
                    </div>
                </div>
            );
            break;
        case 'active_trips':
            content = (
                <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Trip #TR-8821</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Downtown → Airport</p>
                        </div>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded border border-emerald-100 dark:border-emerald-800">On Route</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Trip #TR-8822</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Tech Park → Mall</p>
                        </div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded border border-blue-100 dark:border-blue-800">Picking Up</span>
                    </div>
                    <button className="w-full text-center text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline pt-2">View Live Map</button>
                </div>
            );
            break;
        case 'activity_log':
            content = (
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                    {activityData.map((item, index) => (
                        <div key={index} className="flex gap-4 items-start group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 rounded-lg transition-colors -mx-2">
                            <div className="mt-1 relative">
                                <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-slate-900 relative z-10 group-hover:bg-blue-400 transition-colors"></div>
                                {index !== activityData.length - 1 && (
                                    <div className="absolute top-2 left-1 w-px h-12 bg-slate-100 dark:bg-slate-800 -ml-[0.5px]"></div>
                                )}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{item.action}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">by <span className="font-medium text-slate-700 dark:text-slate-300">{item.user}</span> • {item.time}</p>
                            </div>
                            <div className={`w-24 h-6 flex items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide border
                                ${item.status === 'completed' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' : ''}
                                ${item.status === 'success' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-800' : ''}
                                ${item.status === 'cancelled' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800' : ''}
                                ${item.status === 'pending' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800' : ''}
                            `}>
                                {item.status}
                            </div>
                        </div>
                    ))}
                </div>
            );
            break;

        case 'users':
            content = (
                <div className="grid grid-cols-2 gap-4">
                    {userStatsData.map((stat, index) => (
                        <div
                            key={index}
                            onClick={() => {
                                if (stat.type === 'Drivers') router.push('/admin/drivers');
                                if (stat.type === 'Riders') router.push('/admin/users');
                            }}
                            className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-purple-100 dark:hover:border-purple-900/50 hover:bg-purple-50/30 dark:hover:bg-purple-900/10 transition-colors cursor-pointer bg-white dark:bg-slate-900"
                        >
                            <div className={`w-10 h-10 rounded-lg ${stat.color} dark:bg-opacity-20 flex items-center justify-center mb-3`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.count}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.type}</p>
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full mt-2 inline-block border border-emerald-100 dark:border-emerald-800">
                                {stat.growth}
                            </span>
                        </div>
                    ))}
                </div>
            );
            break;
        case 'approvals':
            const displayData = showAllApprovals ? pendingApprovalsData : pendingApprovalsData.slice(0, 3);
            content = (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    {displayData.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl hover:shadow-sm transition-all">
                            <div className="flex items-center gap-3">
                                <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full border border-white dark:border-slate-600 shadow-sm" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.type} • {item.date}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 items-center">
                                {approvalStatuses[item.id] === 'approved' ? (
                                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md border border-emerald-100 dark:border-emerald-800">
                                        Approval Success
                                    </span>
                                ) : approvalStatuses[item.id] === 'rejected' ? (
                                    <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-md border border-red-100 dark:border-red-800">
                                        Not Approved
                                    </span>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => handleApprove(item.id)}
                                            className="p-1.5 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg transition-colors"
                                            title="Approve"
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleReject(item.id)}
                                            className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                                            title="Reject"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                    {!showAllApprovals && pendingApprovalsData.length > 3 && (
                        <button
                            onClick={() => setShowAllApprovals(true)}
                            className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold text-slate-600 dark:text-slate-300 transition-colors"
                        >
                            View All Approvals
                        </button>
                    )}
                </div>
            );
            break;
        default:
            content = (
                <div className="text-center py-8">
                    <p className="text-slate-500">Detailed analytics for {title} coming soon.</p>
                </div>
            );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm animate-fade-in">
            <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full m-4 overflow-hidden transform transition-all scale-100 ${type === 'activity_log' ? 'max-w-2xl' : 'max-w-md'}`}>
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    {content}
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-center">
                    <button onClick={onClose} className="text-sm font-bold text-blue-600 hover:text-blue-700">Close</button>
                </div>
            </div>
        </div>
    );
};

export default function AdminDashboard() {
    const [selectedCard, setSelectedCard] = useState<string | null>(null);
    const [chartMenuOpen, setChartMenuOpen] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly'>('daily');

    const getCurrentData = () => {
        switch (timeRange) {
            case 'weekly': return weeklyData;
            case 'monthly': return monthlyData;
            default: return revenueData;
        }
    };

    const handleDownloadReport = () => {
        setChartMenuOpen(false);
        alert("Downloading detailed PDF report...");
    };

    const handleExportCSV = () => {
        const headers = ["Day,Revenue,Trips"];
        const rows = revenueData.map(d => `${d.name},${d.value},${d.trips}`);
        const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "revenue_analytics.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setChartMenuOpen(false);
    };

    const handleRefreshData = () => {
        setChartMenuOpen(false);
        setIsRefreshing(true);
        // Simulate data fetching
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    const handleCardClick = (id: string, title: string) => {
        setSelectedCard(selectedCard === id ? null : id);
        // In a real app, we might set a separate 'modalOpen' state, but here we reuse the ID logic
        // For this demo, let's keep it simple: clicking opens the modal
    };

    return (
        <AdminLayout>
            <div className="space-y-8 relative">

                {selectedCard && (
                    <DetailModal
                        isOpen={!!selectedCard}
                        onClose={() => setSelectedCard(null)}
                        title={
                            selectedCard === 'revenue' ? 'Total Revenue' :
                                selectedCard === 'trips' ? 'Active Trips' :
                                    selectedCard === 'users' ? 'User Statistics' :
                                        selectedCard === 'approvals' ? 'Pending Approvals' :
                                            selectedCard === 'activity' ? 'All Recent Activity' : 'Stats'
                        }
                        type={
                            selectedCard === 'revenue' ? 'revenue' :
                                selectedCard === 'trips' ? 'active_trips' :
                                    selectedCard === 'users' ? 'users' :
                                        selectedCard === 'approvals' ? 'approvals' :
                                            selectedCard === 'activity' ? 'activity_log' : 'generic'
                        }
                    />
                )}

                {/* 1. Header Section */}
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Dashboard Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, Admin. Here's what's happening with your platform today.</p>
                </div>

                {/* 2. Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Total Revenue"
                        value="₹8,45,230"
                        trend="up"
                        trendValue="+12.5%"
                        icon={Wallet}
                        colorClass="text-blue-600"
                        bgClass="bg-blue-50/50 dark:bg-blue-900/20"
                        onClick={() => handleCardClick('revenue', 'Total Revenue')}
                        isSelected={selectedCard === 'revenue'}
                    />
                    <StatCard
                        title="Active Trips"
                        value="1,245"
                        trend="up"
                        trendValue="+4.3%"
                        icon={Car}
                        colorClass="text-emerald-500"
                        bgClass="bg-emerald-50/50 dark:bg-emerald-900/20"
                        onClick={() => handleCardClick('trips', 'Active Trips')}
                        isSelected={selectedCard === 'trips'}
                    />
                    <StatCard
                        title="Total Users"
                        value="45.2k"
                        trend="up"
                        trendValue="+8.1%"
                        icon={Users}
                        colorClass="text-purple-600"
                        bgClass="bg-purple-50/50 dark:bg-purple-900/20"
                        onClick={() => handleCardClick('users', 'Total Users')}
                        isSelected={selectedCard === 'users'}
                    />
                    <StatCard
                        title="Pending Approvals"
                        value="28"
                        trend="down"
                        trendValue="-2.5%"
                        icon={FileClock}
                        colorClass="text-amber-500"
                        bgClass="bg-amber-50/50 dark:bg-amber-900/20"
                        onClick={() => handleCardClick('approvals', 'Pending Approvals')}
                        isSelected={selectedCard === 'approvals'}
                    />
                </div>

                {/* 3. Main Content Grid (Charts & Tables) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Revenue Chart */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm relative">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Analytics</h3>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 bg-slate-50/80 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
                                    {['daily', 'weekly', 'monthly'].map((range) => (
                                        <button
                                            key={range}
                                            onClick={() => setTimeRange(range as any)}
                                            className={`relative px-4 py-1.5 text-sm font-semibold capitalize transition-colors z-10 ${timeRange === range ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                                }`}
                                        >
                                            {timeRange === range && (
                                                <motion.div
                                                    layoutId="activeTab"
                                                    className="absolute inset-0 bg-blue-100 dark:bg-blue-900/40 rounded-lg -z-10"
                                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                                />
                                            )}
                                            {range}
                                        </button>
                                    ))}
                                </div>

                                <div className="relative">
                                    <button
                                        onClick={() => setChartMenuOpen(!chartMenuOpen)}
                                        className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                                    >
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                    {chartMenuOpen && (
                                        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                            <button
                                                onClick={handleDownloadReport}
                                                className="w-full text-left px-4 py-3 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                            >
                                                Download Report
                                            </button>
                                            <button
                                                onClick={handleExportCSV}
                                                className="w-full text-left px-4 py-3 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors border-t border-slate-100 dark:border-slate-800"
                                            >
                                                Export Data (CSV)
                                            </button>
                                            <button
                                                onClick={handleRefreshData}
                                                className="w-full text-left px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors border-t border-slate-100 dark:border-slate-800"
                                            >
                                                Refresh Data
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>


                        <div className={`transition-opacity duration-300 ${isRefreshing ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                            <EnhancedChart data={getCurrentData()} />
                        </div>
                        {isRefreshing && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-slate-900/50 rounded-2xl z-10">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
                            </div>
                        )}

                    </div>

                    {/* Right Column: Recent Activity */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h3>
                            <button onClick={() => handleCardClick('activity', 'All Recent Activity')} className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">View All</button>
                        </div>
                        <div className="space-y-6">
                            {activityData.slice(0, 4).map((item, index) => (
                                <div key={index} className="flex gap-4 items-start group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 rounded-lg transition-colors -mx-2">
                                    <div className="mt-1 relative">
                                        <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-slate-800 relative z-10 group-hover:bg-blue-400 transition-colors"></div>
                                        {index !== activityData.length - 1 && (
                                            <div className="absolute top-2 left-1 w-px h-12 bg-slate-100 dark:bg-slate-800 -ml-[0.5px]"></div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{item.action}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">by <span className="font-medium text-slate-700 dark:text-slate-300">{item.user}</span> • {item.time}</p>
                                    </div>
                                    <div className={`w-24 h-6 flex items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide border
                                        ${item.status === 'completed' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' : ''}
                                        ${item.status === 'success' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-800' : ''}
                                        ${item.status === 'cancelled' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800' : ''}
                                        ${item.status === 'pending' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800' : ''}
                                    `}>
                                        {item.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div >
        </AdminLayout >
=======
import { FiTrendingUp, FiUsers, FiDollarSign, FiXCircle, FiBarChart2, FiPieChart, FiActivity, FiMapPin, FiCalendar, FiDownload, FiRefreshCw } from 'react-icons/fi';
import { BRAND_COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS, TRANSITIONS } from '../../styles/brand-colors';

export default function AdminDashboard() {
    const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
    const [selectedZone, setSelectedZone] = useState<number | null>(null);
    const [selectedStat, setSelectedStat] = useState<string | null>(null);
    const [selectedDay, setSelectedDay] = useState<number | null>(null);
    const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);


    const dataSets = {
        week: {
            stats: {
                totalRides: { value: '12,847', change: '+12.5%', trend: 'up', desc: 'Completed trips across all zones' },
                activeDrivers: { value: '1,234', change: '+8.2%', trend: 'up', desc: 'Currently online and available' },
                earnings: { value: '₹3,45,230', change: '+15.3%', trend: 'up', desc: 'Net revenue after partner payouts' },
                cancellations: { value: '2.1%', change: '-0.5%', trend: 'down', desc: '% of total bookings cancelled' }
            },
            barData: [45, 70, 55, 85, 60, 90, 75],
            days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
        },
        month: {
            stats: {
                totalRides: { value: '54,320', change: '+18.2%', trend: 'up', desc: 'Completed trips across all zones' },
                activeDrivers: { value: '1,456', change: '+12.4%', trend: 'up', desc: 'Currently online and available' },
                earnings: { value: '₹14,82,450', change: '+22.1%', trend: 'up', desc: 'Net revenue after partner payouts' },
                cancellations: { value: '1.8%', change: '-0.8%', trend: 'down', desc: '% of total bookings cancelled' }
            },
            barData: [65, 58, 72, 68, 80, 75, 85, 78, 90, 82, 88, 92, 85, 95, 88, 92, 87, 94, 90, 96, 92, 98, 94, 100, 96, 98, 95, 100, 97, 99],
            days: Array.from({ length: 30 }, (_, i) => `${i + 1}`)
        }
    };

    const currentData = dataSets[timeRange];
    const stats = currentData.stats;

    const cityRegions = [
        { id: 0, name: 'Hyderabad Central', drivers: 45, demand: 'High', rides: 234 },
        { id: 1, name: 'Bangalore East', drivers: 32, demand: 'Medium', rides: 156 },
        { id: 2, name: 'Mumbai West', drivers: 28, demand: 'Low', rides: 89 },
        { id: 3, name: 'Delhi South', drivers: 51, demand: 'Very High', rides: 312 },
        { id: 4, name: 'Chennai Airport', drivers: 38, demand: 'High', rides: 198 },
        { id: 5, name: 'Pune Tech Hub', drivers: 42, demand: 'High', rides: 245 },
    ];

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    const handleExport = () => {
        const data = `Time Range: ${timeRange}\nTotal Rides: ${stats.totalRides.value}\nActive Drivers: ${stats.activeDrivers.value}\nEarnings: ${stats.earnings.value}\nCancellations: ${stats.cancellations.value}`;
        const blob = new Blob([data], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard-${timeRange}-${Date.now()}.txt`;
        a.click();
    };

    return (
        <div className="admin-dashboard">
            <div className="dashboard-container">

                <div className="dashboard-header">
                    <div className="header-content">
                        <h1>Analytics Dashboard</h1>
                        <p>Real-time business intelligence and performance metrics</p>
                    </div>
                    <div className="header-actions">
                        <div className="time-range-selector">
                            <FiCalendar size={16} />
                            <select
                                value={timeRange}
                                onChange={(e) => setTimeRange(e.target.value as 'week' | 'month')}
                                className="time-select"
                            >
                                <option value="week">This Week</option>
                                <option value="month">This Month</option>
                            </select>
                        </div>
                        <button className="action-icon-btn" onClick={handleRefresh} title="Refresh Data">
                            <FiRefreshCw size={18} className={isRefreshing ? 'spinning' : ''} />
                        </button>
                        <button className="action-icon-btn" onClick={handleExport} title="Export Data">
                            <FiDownload size={18} />
                        </button>
                    </div>
                </div>


                <div className="stats-grid animate-fade-in-up">
                    {Object.entries(stats).map(([key, stat]) => (
                        <div
                            key={key}
                            className={`stat-card accent-${key === 'totalRides' ? 'blue' : key === 'activeDrivers' ? 'teal' : key === 'earnings' ? 'purple' : 'red'} ${selectedStat === key ? 'selected' : ''}`}
                            onClick={() => setSelectedStat(selectedStat === key ? null : key)}
                        >
                            <div className="stat-header">
                                <div className={`stat-icon-wrapper ${key === 'totalRides' ? 'blue' : key === 'activeDrivers' ? 'teal' : key === 'earnings' ? 'purple' : 'red'}`}>
                                    {key === 'totalRides' && <FiTrendingUp size={24} />}
                                    {key === 'activeDrivers' && <FiUsers size={24} />}
                                    {key === 'earnings' && <FiDollarSign size={24} />}
                                    {key === 'cancellations' && <FiXCircle size={24} />}
                                </div>
                                <span className={`stat-badge ${stat.trend}`}>{stat.change}</span>
                            </div>
                            <div className="stat-content">
                                <h2 className="stat-value">{stat.value}</h2>
                                <span className="stat-label">
                                    {key === 'totalRides' ? 'Total Rides' :
                                        key === 'activeDrivers' ? 'Active Drivers' :
                                            key === 'earnings' ? 'Total Earnings' : 'Cancellations'}
                                </span>
                                <p className="stat-desc">{stat.desc}</p>
                            </div>
                            {selectedStat === key && (
                                <div className="stat-expanded">
                                    <div className="expanded-metric">
                                        <span>Peak Hour</span>
                                        <strong>6-8 PM</strong>
                                    </div>
                                    <div className="expanded-metric">
                                        <span>Avg/Day</span>
                                        <strong>{Math.round(parseInt(stat.value.replace(/[^0-9]/g, '')) / 7)}</strong>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Chart Placeholders with Enhanced Visuals */}
                <div className="charts-grid animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    {/* Interactive Bar Chart */}
                    <div className="chart-placeholder">
                        <div className="placeholder-header">
                            <FiActivity size={20} />
                            <div>
                                <h3>Ride Volume Trends</h3>
                                <p className="chart-subtitle">Daily performance metrics</p>
                            </div>
                        </div>
                        <div className="chart-visual bar-chart">
                            <div className="bars-container">
                                {currentData.barData.slice(0, 7).map((height, i) => (
                                    <div
                                        key={i}
                                        className="bar-wrapper"
                                        onClick={() => setSelectedDay(selectedDay === i ? null : i)}
                                    >
                                        <div
                                            className={`bar ${selectedDay === i ? 'selected' : ''}`}
                                            style={{ height: `${height}%` }}
                                        >
                                            <div className="bar-tooltip">{Math.round(height * 12)} Rides</div>
                                        </div>
                                        <span className="bar-label">{currentData.days[i]}</span>
                                    </div>
                                ))}
                            </div>
                            {selectedDay !== null && (
                                <div className="day-details">
                                    <strong>{currentData.days[selectedDay]}</strong>: {Math.round(currentData.barData[selectedDay] * 12)} rides
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Enhanced Donut Chart */}
                    <div className="chart-placeholder">
                        <div className="placeholder-header">
                            <FiUsers size={20} />
                            <h3>User Demographics</h3>
                        </div>
                        <div className="chart-visual donut-chart">
                            <div className="donut-container">
                                <div
                                    className="donut-ring"
                                    onMouseEnter={() => setHoveredSegment('riders')}
                                    onMouseLeave={() => setHoveredSegment(null)}
                                >
                                    <div className="donut-hole">
                                        <span className="donut-value">
                                            {hoveredSegment === 'riders' ? '65%' :
                                                hoveredSegment === 'drivers' ? '35%' :
                                                    timeRange === 'week' ? '14K' : '58K'}
                                        </span>
                                        <span className="donut-label">
                                            {hoveredSegment || 'Total'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="chart-legend">
                                <div
                                    className="legend-item"
                                    onMouseEnter={() => setHoveredSegment('riders')}
                                    onMouseLeave={() => setHoveredSegment(null)}
                                >
                                    <span className="legend-dot blue"></span>
                                    <span>Riders (65%)</span>
                                </div>
                                <div
                                    className="legend-item"
                                    onMouseEnter={() => setHoveredSegment('drivers')}
                                    onMouseLeave={() => setHoveredSegment(null)}
                                >
                                    <span className="legend-dot teal"></span>
                                    <span>Drivers (35%)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* City Heatmap Visual - Single Select */}
                <div className="heatmap-section animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="section-header">
                        <FiMapPin size={20} />
                        <div>
                            <h2>Regional Performance Map</h2>
                            <p className="section-subtitle">City-wise demand distribution</p>
                        </div>
                    </div>
                    <div className="heatmap-placeholder">
                        <div className="heatmap-grid-visual">
                            {Array.from({ length: 24 }).map((_, i) => {
                                const opacity = Math.random() * 0.7 + 0.1;
                                const isSelected = selectedZone === i;
                                return (
                                    <div
                                        key={i}
                                        className={`heatmap-cell ${isSelected ? 'selected' : ''}`}
                                        style={{
                                            backgroundColor: `rgba(26, 58, 134, ${opacity})`
                                        }}
                                        onClick={() => setSelectedZone(i)}
                                        title={`Region ${i + 1} - Activity: ${Math.round(opacity * 100)}%`}
                                    ></div>
                                );
                            })}
                        </div>

                        {selectedZone !== null ? (
                            <div className="zone-details-panel">
                                <div className="zone-details-header">
                                    <h3>{cityRegions[selectedZone % 6]?.name || `Region ${selectedZone + 1}`}</h3>
                                    <button onClick={() => setSelectedZone(null)} className="close-btn">×</button>
                                </div>
                                <div className="zone-stats">
                                    <div className="zone-stat">
                                        <span className="zone-stat-label">Active Drivers</span>
                                        <span className="zone-stat-value">{cityRegions[selectedZone % 6]?.drivers || 0}</span>
                                    </div>
                                    <div className="zone-stat">
                                        <span className="zone-stat-label">Demand Level</span>
                                        <span className="zone-stat-value demand">{cityRegions[selectedZone % 6]?.demand || 'N/A'}</span>
                                    </div>
                                    <div className="zone-stat">
                                        <span className="zone-stat-label">Rides Today</span>
                                        <span className="zone-stat-value">{cityRegions[selectedZone % 6]?.rides || 0}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="heatmap-overlay">
                                <div className="overlay-content">
                                    <h3>Regional Activity Overview</h3>
                                    <p>Click any city region to view detailed metrics</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .admin-dashboard {
                    min-height: 100vh;
                    background-color: ${BRAND_COLORS.lightGray};
                    padding: ${SPACING.xl};
                    font-family: 'Inter', sans-serif;
                }

                .dashboard-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.xl};
                }

                /* Header */
                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: ${SPACING.lg};
                    flex-wrap: wrap;
                    gap: ${SPACING.md};
                }

                .header-content {
                    text-align: left;
                }

                .dashboard-header h1 {
                    font-size: 24px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0 0 ${SPACING.xs};
                    letter-spacing: -0.5px;
                }

                .dashboard-header p {
                    color: ${BRAND_COLORS.mediumGray};
                    font-size: 14px;
                    margin: 0;
                }

                .header-actions {
                    display: flex;
                    gap: ${SPACING.sm};
                    align-items: center;
                }

                .time-range-selector {
                    display: flex;
                    align-items: center;
                    gap: ${SPACING.sm};
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.sm} ${SPACING.md};
                    border-radius: ${BORDER_RADIUS.md};
                    border: 1px solid ${BRAND_COLORS.border};
                    box-shadow: ${SHADOWS.card};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .time-select {
                    border: none;
                    background: transparent;
                    font-size: 14px;
                    font-weight: 600;
                    color: ${BRAND_COLORS.black};
                    cursor: pointer;
                    outline: none;
                    padding: 4px;
                }

                .action-icon-btn {
                    background: ${BRAND_COLORS.white};
                    border: 1px solid ${BRAND_COLORS.border};
                    border-radius: ${BORDER_RADIUS.md};
                    padding: ${SPACING.sm};
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all ${TRANSITIONS.normal};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .action-icon-btn:hover {
                    background: ${BRAND_COLORS.deepBlue};
                    color: ${BRAND_COLORS.white};
                    transform: translateY(-2px);
                }

                .spinning {
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                /* Stats Grid - Enhanced */
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: ${SPACING.lg};
                }

                .stat-card {
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.lg};
                    border-radius: ${BORDER_RADIUS.lg};
                    box-shadow: ${SHADOWS.card};
                    border: 1px solid ${BRAND_COLORS.border};
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.md};
                    transition: all ${TRANSITIONS.normal};
                    position: relative;
                    overflow: hidden;
                    cursor: pointer;
                }

                .stat-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 24px rgba(0,0,0,0.08);
                }

                .stat-card.selected {
                    border-color: ${BRAND_COLORS.deepBlue};
                    box-shadow: 0 0 0 2px ${BRAND_COLORS.deepBlue}20;
                }

                /* Accents */
                .stat-card.accent-blue { border-bottom: 4px solid ${BRAND_COLORS.deepBlue}; }
                .stat-card.accent-teal { border-bottom: 4px solid ${BRAND_COLORS.tealGreen}; }
                .stat-card.accent-purple { border-bottom: 4px solid ${BRAND_COLORS.deepBlue}; }
                .stat-card.accent-red { border-bottom: 4px solid ${BRAND_COLORS.error}; }

                .stat-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .stat-icon-wrapper {
                    width: 48px;
                    height: 48px;
                    border-radius: ${BORDER_RADIUS.md};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .stat-icon-wrapper.blue { background: ${BRAND_COLORS.deepBlue}15; color: ${BRAND_COLORS.deepBlue}; }
                .stat-icon-wrapper.teal { background: ${BRAND_COLORS.tealGreen}15; color: ${BRAND_COLORS.tealGreen}; }
                .stat-icon-wrapper.purple { background: ${BRAND_COLORS.deepBlue}15; color: ${BRAND_COLORS.deepBlue}; }
                .stat-icon-wrapper.red { background: ${BRAND_COLORS.error}15; color: ${BRAND_COLORS.error}; }

                .stat-badge {
                    font-size: 12px;
                    font-weight: 700;
                    padding: 4px 8px;
                    border-radius: ${BORDER_RADIUS.full};
                }

                .stat-badge.up { background: ${BRAND_COLORS.tealGreen}15; color: ${BRAND_COLORS.tealGreen}; }
                .stat-badge.down { background: ${BRAND_COLORS.error}15; color: ${BRAND_COLORS.error}; }

                .stat-content {
                    display: flex;
                    flex-direction: column;
                }

                .stat-value {
                    font-size: 28px;
                    font-weight: 800;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                    line-height: 1.2;
                }

                .stat-label {
                    font-size: 13px;
                    font-weight: 600;
                    color: ${BRAND_COLORS.mediumGray};
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-top: 4px;
                }
                
                .stat-desc {
                    font-size: 12px;
                    color: ${BRAND_COLORS.lightTextGray};
                    margin: 4px 0 0 0;
                    line-height: 1.4;
                }

                .stat-expanded {
                    display: flex;
                    gap: ${SPACING.md};
                    padding-top: ${SPACING.md};
                    margin-top: ${SPACING.sm};
                    border-top: 1px solid ${BRAND_COLORS.border};
                    animation: slideDown 0.3s ease-out;
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .expanded-metric {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .expanded-metric span {
                    font-size: 11px;
                    color: ${BRAND_COLORS.mediumGray};
                }

                .expanded-metric strong {
                    font-size: 16px;
                    color: ${BRAND_COLORS.black};
                }

                /* Charts Grid */
                .charts-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: ${SPACING.lg};
                }

                .chart-placeholder {
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    border: 1px solid ${BRAND_COLORS.border};
                    box-shadow: ${SHADOWS.card};
                    padding: ${SPACING.lg};
                    min-height: 320px;
                    display: flex;
                    flex-direction: column;
                }

                .placeholder-header {
                    display: flex;
                    align-items: center;
                    gap: ${SPACING.sm};
                    margin-bottom: ${SPACING.lg};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .placeholder-header h3 {
                    font-size: 18px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                }

                .chart-subtitle {
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    margin: 2px 0 0 0;
                }

                /* Bar Chart Visual */
                .chart-visual {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                }

                .bars-container {
                    display: flex;
                    align-items: flex-end;
                    gap: 12px;
                    height: 180px;
                    width: 100%;
                    padding-bottom: 20px;
                    border-bottom: 1px solid ${BRAND_COLORS.border};
                }

                .bar-wrapper {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    height: 100%;
                    justify-content: flex-end;
                    position: relative;
                    cursor: pointer;
                }

                .bar {
                    width: 100%;
                    max-width: 30px;
                    background: linear-gradient(180deg, ${BRAND_COLORS.deepBlue}, #3B82F6);
                    border-radius: 4px 4px 0 0;
                    transition: all 0.3s;
                    position: relative;
                }

                .bar.selected {
                    background: linear-gradient(180deg, ${BRAND_COLORS.tealGreen}, #10B981);
                    transform: scaleY(1.05);
                }
                
                .bar:hover .bar-tooltip {
                    opacity: 1;
                    transform: translateX(-50%) translateY(-5px);
                }
                
                .bar-tooltip {
                    position: absolute;
                    bottom: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: ${BRAND_COLORS.black};
                    color: ${BRAND_COLORS.white};
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 10px;
                    white-space: nowrap;
                    opacity: 0;
                    transition: all 0.2s;
                    pointer-events: none;
                }

                .bar-label {
                    margin-top: 8px;
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    font-weight: 600;
                }

                .day-details {
                    margin-top: ${SPACING.md};
                    padding: ${SPACING.sm} ${SPACING.md};
                    background: ${BRAND_COLORS.tealGreen}10;
                    border-radius: ${BORDER_RADIUS.md};
                    color: ${BRAND_COLORS.black};
                    font-size: 14px;
                }

                /* Donut Chart Visual */
                .donut-chart {
                    flex-direction: column;
                    gap: ${SPACING.lg};
                }

                .donut-container {
                    position: relative;
                    width: 160px;
                    height: 160px;
                }

                .donut-ring {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: conic-gradient(
                        ${BRAND_COLORS.deepBlue} 0% 65%, 
                        ${BRAND_COLORS.tealGreen} 65% 100%
                    );
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s;
                }

                .donut-ring:hover {
                    transform: scale(1.05);
                }

                .donut-hole {
                    width: 70%;
                    height: 70%;
                    background: ${BRAND_COLORS.white};
                    border-radius: 50%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .donut-value {
                    font-size: 24px;
                    font-weight: 800;
                    color: ${BRAND_COLORS.black};
                    transition: all 0.3s;
                }

                .donut-label {
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    text-transform: capitalize;
                }

                .chart-legend {
                    display: flex;
                    gap: ${SPACING.lg};
                }

                .legend-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13px;
                    color: ${BRAND_COLORS.darkGray};
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .legend-item:hover {
                    color: ${BRAND_COLORS.black};
                    transform: translateX(4px);
                }

                .legend-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                }

                .legend-dot.blue { background: ${BRAND_COLORS.deepBlue}; }
                .legend-dot.teal { background: ${BRAND_COLORS.tealGreen}; }

                /* Heatmap Section */
                .heatmap-section {
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.md};
                }

                .section-header {
                    display: flex;
                    align-items: center;
                    gap: ${SPACING.sm};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .section-header h2 {
                    font-size: 20px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                }

                .section-subtitle {
                    font-size: 13px;
                    color: ${BRAND_COLORS.mediumGray};
                    margin: 2px 0 0 0;
                }

                .heatmap-placeholder {
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    border: 1px solid ${BRAND_COLORS.border};
                    box-shadow: ${SHADOWS.card};
                    padding: ${SPACING.lg};
                    min-height: 300px;
                    position: relative;
                    overflow: hidden;
                }

                .heatmap-grid-visual {
                    display: grid;
                    grid-template-columns: repeat(8, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    gap: 4px;
                    height: 100%;
                    min-height: 260px;
                    opacity: 0.6;
                }

                .heatmap-cell {
                    border-radius: 4px;
                    transition: all 0.3s;
                    cursor: pointer;
                }
                
                .heatmap-cell:hover {
                    opacity: 1 !important;
                    transform: scale(1.05);
                    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                }

                .heatmap-cell.selected {
                    opacity: 1 !important;
                    border: 2px solid ${BRAND_COLORS.white};
                    box-shadow: 0 0 0 2px ${BRAND_COLORS.deepBlue};
                }

                .heatmap-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.9) 100%);
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    padding-bottom: ${SPACING.xl};
                    pointer-events: none;
                }

                .overlay-content {
                    text-align: center;
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.lg} ${SPACING.xl};
                    border-radius: ${BORDER_RADIUS.lg};
                    box-shadow: ${SHADOWS.modal};
                    border: 1px solid ${BRAND_COLORS.border};
                }

                .overlay-content h3 {
                    font-size: 18px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0 0 4px 0;
                }

                .overlay-content p {
                    color: ${BRAND_COLORS.mediumGray};
                    margin: 0;
                    font-size: 14px;
                }

                /* Zone Details Panel */
                .zone-details-panel {
                    position: absolute;
                    bottom: ${SPACING.lg};
                    right: ${SPACING.lg};
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    box-shadow: ${SHADOWS.modal};
                    border: 2px solid ${BRAND_COLORS.deepBlue};
                    padding: ${SPACING.lg};
                    min-width: 280px;
                    animation: slideIn 0.3s ease-out;
                }

                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .zone-details-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: ${SPACING.md};
                    padding-bottom: ${SPACING.sm};
                    border-bottom: 1px solid ${BRAND_COLORS.border};
                }

                .zone-details-header h3 {
                    font-size: 16px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                }

                .close-btn {
                    background: none;
                    border: none;
                    font-size: 24px;
                    color: ${BRAND_COLORS.mediumGray};
                    cursor: pointer;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: color ${TRANSITIONS.normal};
                }

                .close-btn:hover {
                    color: ${BRAND_COLORS.error};
                }

                .zone-stats {
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.md};
                }

                .zone-stat {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .zone-stat-label {
                    font-size: 13px;
                    color: ${BRAND_COLORS.mediumGray};
                    font-weight: 500;
                }

                .zone-stat-value {
                    font-size: 16px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                }

                .zone-stat-value.demand {
                    color: ${BRAND_COLORS.deepBlue};
                }

                /* Animations */
                .animate-fade-in-up {
                    animation: fadeInUp 0.6s ease-out forwards;
                    opacity: 0;
                    transform: translateY(20px);
                }

                @keyframes fadeInUp {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* Responsive */
                @media (max-width: 1024px) {
                    .stats-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (max-width: 768px) {
                    .stats-grid, .charts-grid {
                        grid-template-columns: 1fr;
                    }
                    .admin-dashboard {
                        padding: ${SPACING.md};
                    }
                    .heatmap-grid-visual {
                        grid-template-columns: repeat(4, 1fr);
                        grid-template-rows: repeat(6, 1fr);
                    }
                    .zone-details-panel {
                        left: ${SPACING.lg};
                        right: ${SPACING.lg};
                        bottom: ${SPACING.lg};
                    }
                    .dashboard-header {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                    .header-actions {
                        width: 100%;
                        justify-content: space-between;
                    }
                }
            `}</style>
        </div>
>>>>>>> origin/feature/all-ui-updates
    );
}
