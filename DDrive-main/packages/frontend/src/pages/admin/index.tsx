import React, { useState } from 'react';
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

const StatCard = ({ title, value, trend, trendValue, icon: Icon, colorClass, onClick, isSelected }: any) => {
    const isPositive = trend === 'up';

    return (
        <div
            onClick={onClick}
            className={`
                relative overflow-hidden cursor-pointer transition-all duration-300
                bg-white p-6 rounded-2xl border shadow-sm
                ${isSelected ? 'ring-2 ring-blue-500 border-transparent shadow-md' : 'border-slate-100'}
            `}
        >
            <div className="flex justify-between items-start mb-4 relative z-10">
                {/* Icon without background container, using React icons explicitly */}
                <div className={`transition-colors duration-300 ${isSelected ? 'text-blue-600' : colorClass}`}>
                    <Icon className="w-8 h-8" />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {trendValue}
                    </div>
                )}
            </div>
            <div className="relative z-10">
                <p className="text-slate-500 text-sm font-medium mb-1 transition-colors">{title}</p>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
            </div>
        </div>
    );
};

// ... Chart component ...

const EnhancedChart = ({ data }: { data: any[] }) => {
    return (
        <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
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
                                    <div className="bg-white p-4 rounded-xl shadow-xl border border-slate-100">
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{label}</p>
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                                <p className="text-sm font-bold text-slate-800">
                                                    Revenue: <span className="text-blue-600">₹{payload[0].value}</span>
                                                </p>
                                            </div>
                                            {payload[1] && (
                                                <div className="flex items-center gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                    <p className="text-sm font-bold text-slate-800">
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
                    <div className="p-4 bg-blue-50 rounded-xl flex justify-between items-center">
                        <div>
                            <p className="text-sm text-blue-600 font-medium">Net Income</p>
                            <p className="text-2xl font-bold text-blue-900">₹6,24,100</p>
                        </div>
                        <div className="h-8 w-px bg-blue-200"></div>
                        <div>
                            <p className="text-sm text-blue-600 font-medium">Payouts</p>
                            <p className="text-2xl font-bold text-blue-900">₹2,21,130</p>
                        </div>
                    </div>
                    <div className="text-sm text-slate-500">
                        <p>Detailed breakdown of daily revenue streams and driver payouts.</p>
                        <ul className="mt-2 space-y-2">
                            <li className="flex justify-between"><span>Ride Commission</span> <span className="font-bold text-slate-700">₹12,400</span></li>
                            <li className="flex justify-between"><span>Surge Pricing</span> <span className="font-bold text-slate-700">₹3,200</span></li>
                        </ul>
                    </div>
                </div>
            );
            break;
        case 'active_trips':
            content = (
                <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900">Trip #TR-8821</p>
                            <p className="text-xs text-slate-500">Downtown → Airport</p>
                        </div>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">On Route</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900">Trip #TR-8822</p>
                            <p className="text-xs text-slate-500">Tech Park → Mall</p>
                        </div>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Picking Up</span>
                    </div>
                    <button className="w-full text-center text-sm text-blue-600 font-medium hover:underline pt-2">View Live Map</button>
                </div>
            );
            break;
        case 'activity_log':
            content = (
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                    {activityData.map((item, index) => (
                        <div key={index} className="flex gap-4 items-start group hover:bg-slate-50 p-2 rounded-lg transition-colors -mx-2">
                            <div className="mt-1 relative">
                                <div className="w-2 h-2 rounded-full bg-slate-300 ring-4 ring-white relative z-10 group-hover:bg-blue-400 transition-colors"></div>
                                {index !== activityData.length - 1 && (
                                    <div className="absolute top-2 left-1 w-px h-12 bg-slate-100 -ml-[0.5px]"></div>
                                )}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors">{item.action}</p>
                                <p className="text-xs text-slate-500 mt-0.5">by <span className="font-medium text-slate-700">{item.user}</span> • {item.time}</p>
                            </div>
                            <div className={`mobile-hide px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide
                                ${item.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : ''}
                                ${item.status === 'success' ? 'bg-blue-50 text-blue-600' : ''}
                                ${item.status === 'cancelled' ? 'bg-red-50 text-red-600' : ''}
                                ${item.status === 'pending' ? 'bg-amber-50 text-amber-600' : ''}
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
                            className="p-4 rounded-xl border border-slate-100 hover:border-purple-100 hover:bg-purple-50/30 transition-colors cursor-pointer"
                        >
                            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold text-slate-900">{stat.count}</p>
                            <p className="text-sm text-slate-500 font-medium">{stat.type}</p>
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mt-2 inline-block">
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
                        <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl hover:shadow-sm transition-all">
                            <div className="flex items-center gap-3">
                                <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full border border-white shadow-sm" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                                    <p className="text-xs text-slate-500">{item.type} • {item.date}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 items-center">
                                {approvalStatuses[item.id] === 'approved' ? (
                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                                        Approval Success
                                    </span>
                                ) : approvalStatuses[item.id] === 'rejected' ? (
                                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-md">
                                        Not Approved
                                    </span>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => handleApprove(item.id)}
                                            className="p-1.5 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors"
                                            title="Approve"
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleReject(item.id)}
                                            className="p-1.5 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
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
                            className="w-full py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-bold text-slate-600 transition-colors"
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
            <div className={`bg-white rounded-2xl shadow-2xl w-full m-4 overflow-hidden transform transition-all scale-100 ${type === 'activity_log' ? 'max-w-2xl' : 'max-w-md'}`}>
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    {content}
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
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
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
                    <p className="text-slate-500 mt-1">Welcome back, Admin. Here's what's happening with your platform today.</p>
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
                        onClick={() => handleCardClick('approvals', 'Pending Approvals')}
                        isSelected={selectedCard === 'approvals'}
                    />
                </div>

                {/* 3. Main Content Grid (Charts & Tables) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Revenue Chart */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Revenue Analytics</h3>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 bg-slate-50/80 p-1.5 rounded-xl border border-slate-100">
                                    {['daily', 'weekly', 'monthly'].map((range) => (
                                        <button
                                            key={range}
                                            onClick={() => setTimeRange(range as any)}
                                            className={`relative px-4 py-1.5 text-sm font-semibold capitalize transition-colors z-10 ${timeRange === range ? 'text-blue-700' : 'text-slate-500 hover:text-slate-700'
                                                }`}
                                        >
                                            {timeRange === range && (
                                                <motion.div
                                                    layoutId="activeTab"
                                                    className="absolute inset-0 bg-blue-100 rounded-lg -z-10"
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
                                        className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                                    >
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                    {chartMenuOpen && (
                                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                            <button
                                                onClick={handleDownloadReport}
                                                className="w-full text-left px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                                            >
                                                Download Report
                                            </button>
                                            <button
                                                onClick={handleExportCSV}
                                                className="w-full text-left px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors border-t border-slate-100"
                                            >
                                                Export Data (CSV)
                                            </button>
                                            <button
                                                onClick={handleRefreshData}
                                                className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-slate-100"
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
                            <div className="absolute inset-0 flex items-center justify-center bg-white/50 rounded-2xl z-10">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            </div>
                        )}

                    </div>

                    {/* Right Column: Recent Activity */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                            <button onClick={() => handleCardClick('activity', 'All Recent Activity')} className="text-sm text-blue-600 font-medium hover:underline">View All</button>
                        </div>
                        <div className="space-y-6">
                            {activityData.slice(0, 4).map((item, index) => (
                                <div key={index} className="flex gap-4 items-start group hover:bg-slate-50 p-2 rounded-lg transition-colors -mx-2">
                                    <div className="mt-1 relative">
                                        <div className="w-2 h-2 rounded-full bg-slate-300 ring-4 ring-white relative z-10 group-hover:bg-blue-400 transition-colors"></div>
                                        {index !== activityData.length - 1 && (
                                            <div className="absolute top-2 left-1 w-px h-12 bg-slate-100 -ml-[0.5px]"></div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors">{item.action}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">by <span className="font-medium text-slate-700">{item.user}</span> • {item.time}</p>
                                    </div>
                                    <div className={`mobile-hide px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide
                                        ${item.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : ''}
                                        ${item.status === 'success' ? 'bg-blue-50 text-blue-600' : ''}
                                        ${item.status === 'cancelled' ? 'bg-red-50 text-red-600' : ''}
                                        ${item.status === 'pending' ? 'bg-amber-50 text-amber-600' : ''}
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
    );
}
