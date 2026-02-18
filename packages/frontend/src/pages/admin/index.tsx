import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { adminService } from '../../services/admin.service';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    TrendingUp,
    TrendingDown,
    MoreHorizontal,
    X,
    ChevronRight,
    Clock,
    Check,
    Wallet,
    Car,
    Users,
    FileClock,
    LayoutGrid,
    ChevronDown
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    AreaChart,
    Area,
    PieChart,
    Pie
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
    { name: 'Jul', value: 88000, trips: 2600 },
    { name: 'Aug', value: 95000, trips: 2900 },
    { name: 'Sep', value: 105000, trips: 3100 },
    { name: 'Oct', value: 112000, trips: 3400 },
    { name: 'Nov', value: 125000, trips: 3800 },
    { name: 'Dec', value: 140000, trips: 4200 },
];

const yearlyData = [
    { name: '2021', value: 780000, trips: 22000 },
    { name: '2022', value: 950000, trips: 28000 },
    { name: '2023', value: 1250000, trips: 35000 },
    { name: '2024', value: 1450000, trips: 42000 },
    { name: '2025', value: 1850000, trips: 55000 },
];

const activityData = [
    { time: '10:42 AM', user: 'Alice Johnson', action: 'Requested a ride', status: 'pending', type: 'rider', target: '/admin/users' },
    { time: '10:30 AM', user: 'Mike Ross', action: 'Completed trip #BK-2023', status: 'completed', type: 'trip', target: '/admin/bookings' },
    { time: '10:15 AM', user: 'Sarah Lee', action: 'Uploaded DL for verification', status: 'success', type: 'driver', target: '/admin/drivers' },
    { time: '09:50 AM', user: 'John Doe', action: 'Cancelled trip #BK-2022', status: 'cancelled', type: 'trip', target: '/admin/bookings' },
    { time: '09:15 AM', user: 'Robert Chen', action: 'Withdrew ₹2,500 earnings', status: 'success', type: 'financial', target: '/admin/financials' },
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

const recentSignupsData = [
    { id: 1, name: 'Alex Rivera', role: 'Driver', email: 'alex.r@example.com', time: '5 mins ago', status: 'Pending Verification', avatar: 'https://i.pravatar.cc/150?u=alex' },
    { id: 2, name: 'Elena Gilbert', role: 'Rider', email: 'elena.g@example.com', time: '12 mins ago', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=elena' },
    { id: 3, name: 'Marcus Thorne', role: 'Driver', email: 'marcus.t@example.com', time: '25 mins ago', status: 'Document Upload', avatar: 'https://i.pravatar.cc/150?u=marcus' },
    { id: 4, name: 'Sarah Jenkins', role: 'Rider', email: 'sarah.j@example.com', time: '1 hour ago', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    { id: 5, name: 'Vikram Singh', role: 'Driver', email: 'vik.s@example.com', time: '2 hours ago', status: 'Pending Verification', avatar: 'https://i.pravatar.cc/150?u=vikram' },
];

const activeDriversData = [
    { id: 101, name: 'Rajesh Kumar', car: 'Swift Dzire', status: 'On Trip', route: 'Koramangala → HSR', time: '12m left', avatar: 'https://i.pravatar.cc/150?u=rajesh' },
    { id: 102, name: 'Sarah Wilson', car: 'Honda City', status: 'Online', route: 'Indiranagar', time: 'Idle 5m', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    { id: 103, name: 'Mike Ross', car: 'Toyota Innova', status: 'On Trip', route: 'Airport → MG Road', time: '45m left', avatar: 'https://i.pravatar.cc/150?u=mike' },
    { id: 104, name: 'Priya P', car: 'Hyundai Creta', status: 'Online', route: 'Whitefield', time: 'Idle 2m', avatar: 'https://i.pravatar.cc/150?u=priya' },
    { id: 105, name: 'Tom Hardy', car: 'Tata Nexon', status: 'Offline', route: 'Last seen: JP Nagar', time: '2h ago', avatar: 'https://i.pravatar.cc/150?u=tom' },
];

// --- Enhanced Components ---

// Map theme colors to specific Tailwind classes for borders and backgrounds
const StatCard = ({ title, value, trend, trendValue, icon: Icon, themeColor = 'blue', onClick, isSelected, showGraph = true, sparkData }: any) => {
    const isPositive = trend === 'up';

    // Map theme colors to specific Tailwind classes for borders and backgrounds
    const themeClasses: any = {
        blue: {
            hoverBorder: 'hover:border-blue-200 dark:hover:border-blue-800',
            hoverBg: 'hover:bg-blue-50/50 dark:hover:bg-blue-900/10',
            iconText: 'text-blue-600 dark:text-blue-400',
            ring: 'ring-blue-500'
        },
        emerald: {
            hoverBorder: 'hover:border-emerald-200 dark:hover:border-emerald-800',
            hoverBg: 'hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10',
            iconText: 'text-emerald-600 dark:text-emerald-400',
            ring: 'ring-emerald-500'
        },
        violet: {
            hoverBorder: 'hover:border-violet-200 dark:hover:border-violet-800',
            hoverBg: 'hover:bg-violet-50/50 dark:hover:bg-violet-900/10',
            iconText: 'text-violet-600 dark:text-violet-400',
            ring: 'ring-violet-500'
        },
        amber: {
            hoverBorder: 'hover:border-amber-200 dark:hover:border-amber-800',
            hoverBg: 'hover:bg-amber-50/50 dark:hover:bg-amber-900/10',
            iconText: 'text-amber-600 dark:text-amber-400',
            ring: 'ring-amber-500'
        }
    };

    const currentTheme = themeClasses[themeColor] || themeClasses.blue;

    return (
        <div
            onClick={onClick}
            className={`
                relative overflow-hidden cursor-pointer transition-all duration-500
                p-5 rounded-2xl border group bg-white dark:bg-slate-900
                border-slate-100 dark:border-slate-800
                ${currentTheme.hoverBorder} ${currentTheme.hoverBg}
                ${isSelected ? `ring-2 ${currentTheme.ring} border-transparent shadow-xl transform scale-[1.01]` : ''}
            `}
        >
            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`transition-colors duration-300 ${isSelected ? 'text-deep-blue' : currentTheme.iconText}`}>
                    <Icon className="w-8 h-8 transition-transform duration-500" />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg ${isPositive ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
                        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {trendValue}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-end relative z-10">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1 transition-colors">{title}</p>
                    <h3 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight tabular-nums">{value}</h3>
                </div>

                {/* Mini Sparkline - Chaining the graph theme */}
                {showGraph && (
                    <div className="w-16 h-8 opacity-40 group-hover:opacity-100 transition-opacity">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparkData || [4, 7, 5, 9, 6, 12, 8].map(v => ({ v }))}>
                                <Area
                                    type="monotone"
                                    dataKey="v"
                                    stroke={isPositive ? '#10b981' : '#ef4444'}
                                    strokeWidth={2}
                                    fill={isPositive ? '#10b981' : '#ef4444'}
                                    fillOpacity={0.1}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>

            {/* Background design element */}
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-current opacity-[0.03] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
        </div>
    );
};

// ... Chart component ...

const EnhancedChart = ({ data }: { data: any[] }) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const renderActiveLabel = (props: any) => {
        const { x, y, width, index, value } = props;
        if (index !== activeIndex) return null;

        const isLast = index === (data.length - 1);
        const finalX = isLast ? x - 85 : x + width + 8;
        const finalY = y;

        return (
            <g>
                <foreignObject
                    x={finalX}
                    y={finalY}
                    width={80}
                    height={35}
                    className="overflow-visible pointer-events-none"
                >
                    <div className="custom-floating-tooltip shadow-xl border border-slate-100 dark:border-slate-800 transition-none !py-1 !px-2 !min-w-0 !w-fit whitespace-nowrap">
                        <p className="text-[11px] font-bold text-slate-900 dark:text-white tabular-nums">
                            ₹{Number(value).toLocaleString()}
                        </p>
                    </div>
                </foreignObject>
            </g>
        );
    };

    const renderCustomBar = (props: any) => {
        const { fill, x, y, width, height, index } = props;
        const isActive = index === activeIndex;

        return (
            <g>
                {/* Main Bar with Premium Rounded Radius */}
                <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    fill={fill}
                    rx={width / 2}
                    ry={width / 2}
                    className="transition-all duration-300"
                />

                {/* Custom 'Nucleus' Design for Active Bar */}
                {isActive && (
                    <g className="animate-in fade-in zoom-in duration-300">
                        {/* Vertical Conduit Line */}
                        <line
                            x1={x + width / 2}
                            y1={y + 15}
                            x2={x + width / 2}
                            y2={y + height - 20}
                            stroke="white"
                            strokeWidth="2"
                            strokeOpacity="0.4"
                            strokeLinecap="round"
                        />

                        {/* Outer Glow Halo */}
                        <circle
                            cx={x + width / 2}
                            cy={y + 6}
                            r={10}
                            fill="#059669"
                            fillOpacity="0.2"
                        />

                        {/* Main Nucleus Circle */}
                        <circle
                            cx={x + width / 2}
                            cy={y + 6}
                            r={6.5}
                            fill="white"
                            stroke="#059669"
                            strokeWidth="2.5"
                            style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.1))' }}
                        />

                        {/* Inner Core Dot */}
                        <circle
                            cx={x + width / 2}
                            cy={y + 6}
                            r={1.5}
                            fill="#059669"
                        />
                    </g>
                )}
            </g>
        );
    };

    return (
        <div className="h-[420px] w-full mt-4" style={{ outline: 'none' }}>
            <style dangerouslySetInnerHTML={{
                __html: `
                .recharts-wrapper:focus, 
                .recharts-surface:focus,
                .recharts-container:focus {
                    outline: none !important;
                }
                .custom-floating-tooltip {
                    background: white;
                    border-radius: 12px;
                    padding: 8px 14px;
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                    border: 1px solid #f1f5f9;
                    min-width: 120px;
                    text-align: center;
                }
                .dark .custom-floating-tooltip {
                    background: #1e293b;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                }
            `}} />
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{ top: 20, right: 40, left: -20, bottom: 20 }}
                    onMouseMove={(state: any) => {
                        if (state && state.activeTooltipIndex !== undefined) {
                            setActiveIndex(Number(state.activeTooltipIndex));
                        }
                    }}
                    onMouseLeave={() => setActiveIndex(null)}
                >
                    <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="activeBarGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#059669" stopOpacity={0.9} />
                            <stop offset="100%" stopColor="#059669" stopOpacity={0.4} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.6} />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                        dy={8}
                        height={45}
                        interval={0}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 500 }}
                        tickFormatter={(value) => `₹${value > 0 ? (value / 1000).toFixed(0) + 'k' : '0k'}`}
                    />
                    <Tooltip
                        cursor={false}
                        content={() => null}
                    />
                    <Bar
                        dataKey="value"
                        radius={[50, 50, 0, 0]}
                        barSize={40}
                        animationDuration={400}
                        isAnimationActive={true}
                        label={renderActiveLabel}
                        shape={renderCustomBar}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={index === activeIndex ? "url(#activeBarGradient)" : "url(#barGradient)"}
                            />
                        ))}
                    </Bar>
                </BarChart>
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
                    <div className="p-4 bg-blue-50 dark:bg-blue-900 border border-blue-100 dark:border-blue-800 rounded-xl flex justify-between items-center">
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
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900 px-2 py-1 rounded border border-emerald-100 dark:border-emerald-800">On Route</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Trip #TR-8822</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Tech Park → Mall</p>
                        </div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900 px-2 py-1 rounded border border-blue-100 dark:border-blue-800">Picking Up</span>
                    </div>
                    <button className="w-full text-center text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline pt-2">View Live Map</button>
                </div>
            );
            break;
        case 'activity_log':
            content = (
                <div className="space-y-2">
                    {activityData.map((item, index) => (
                        <div key={index} className="flex gap-6 items-start group p-2 rounded-2xl transition-all duration-300">
                            <div className="mt-1.5 relative flex flex-col items-center">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 ring-4 ring-white dark:ring-slate-900 relative z-10 group-hover:bg-blue-400 dark:group-hover:bg-blue-500 transition-colors"></div>
                                {index !== activityData.length - 1 && (
                                    <div className="absolute top-2.5 w-0.5 h-16 bg-slate-50 dark:bg-slate-800 -z-0"></div>
                                )}
                            </div>
                            <div className="flex-1 pb-6">
                                <p className="text-[15px] font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{item.action}</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">by <span className="text-slate-700 dark:text-slate-300 font-bold">{item.user}</span> • {item.time}</p>
                            </div>
                            <div className={`shrink-0 px-4 py-1.5 rounded-full text-[10px] font-bold border transition-all
                                ${item.status === 'completed' || item.status === 'success' ? 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800/50' : ''}
                                ${item.status === 'success' ? 'bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-800/50' : ''}
                                ${item.status === 'cancelled' ? 'bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800/50' : ''}
                                ${item.status === 'pending' ? 'bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800/50' : ''}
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
                            className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-purple-200 dark:hover:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900 transition-colors cursor-pointer bg-white dark:bg-slate-950"
                        >
                            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.count}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.type}</p>
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900 px-2 py-0.5 rounded-full mt-2 inline-block border border-emerald-100 dark:border-emerald-800">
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
                        <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl hover:shadow-sm transition-all">
                            <div className="flex items-center gap-3">
                                <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full border border-white dark:border-slate-600 shadow-sm" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.type} • {item.date}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 items-center">
                                {approvalStatuses[item.id] === 'approved' ? (
                                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900 px-2 py-1 rounded-md border border-emerald-100 dark:border-emerald-800">
                                        Approval Success
                                    </span>
                                ) : approvalStatuses[item.id] === 'rejected' ? (
                                    <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900 px-2 py-1 rounded-md border border-red-100 dark:border-red-800">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 animate-fade-in">
            <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full m-4 overflow-hidden transform transition-all scale-100 ${type === 'activity_log' ? 'max-w-2xl' : 'max-w-md'}`}>
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 overflow-y-auto max-h-[80vh] scrollbar-hide">
                    {content}
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800 text-center">
                    <button onClick={onClose} className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">Close</button>
                </div>
            </div>
        </div>
    );
};

export default function AdminDashboard() {
    const router = useRouter();
    const [selectedCard, setSelectedCard] = useState<string | null>(null);
    const [chartMenuOpen, setChartMenuOpen] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [timeRange, setTimeRange] = useState<'weekly' | 'monthly' | 'yearly'>('weekly');
    const [timeMenuOpen, setTimeMenuOpen] = useState(false);

    const [stats, setStats] = useState({
        totalRevenue: '₹0',
        totalTrips: '0',
        newUsers: '0',
        pendingApprovals: '0',
        revenueTrend: '+0%',
        tripsTrend: '+0%',
        usersTrend: '+0%',
        approvalsTrend: '+0%'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const res = await adminService.getDashboardStats();
                if (res.success) {
                    setStats({
                        totalRevenue: `₹${(res.data.totalRevenue || 0).toLocaleString()}`,
                        totalTrips: (res.data.totalTrips || 0).toString(),
                        newUsers: (res.data.newUsers || 0).toString(),
                        pendingApprovals: (res.data.pendingApprovals || 0).toString(),
                        revenueTrend: res.data.revenueTrend || '+0%',
                        tripsTrend: res.data.tripsTrend || '+0%',
                        usersTrend: res.data.usersTrend || '+0%',
                        approvalsTrend: res.data.approvalsTrend || '+0%'
                    });
                }
            } catch (err) {
                console.error('Fetch dashboard stats error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const getCurrentData = () => {
        switch (timeRange) {
            case 'weekly': return revenueData; // revenueData is daily for a week
            case 'monthly': return monthlyData;
            case 'yearly': return yearlyData;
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
            <Head>
                <title>Admin Dashboard | D-Drive</title>
            </Head>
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
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">System Overview</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Real-time platform metrics and daily performance tracking.</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="px-4 py-2 border-r border-slate-100 dark:border-slate-800">
                            <p className="text-[10px] font-bold text-slate-400">New Drivers</p>
                            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">+8 Today</p>
                        </div>
                        <div className="px-4 py-2 border-r border-slate-100 dark:border-slate-800">
                            <p className="text-[10px] font-bold text-slate-400">New Riders</p>
                            <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 mt-0.5">+12 Today</p>
                        </div>
                        <div className="px-4 py-2">
                            <p className="text-[10px] font-bold text-slate-400">Live Trips</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 mt-0.5">24 Active</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Total Revenue"
                        value={stats.totalRevenue}
                        trend="up"
                        trendValue={stats.revenueTrend}
                        icon={Wallet}
                        themeColor="blue"
                        onClick={() => handleCardClick('revenue', 'Financial Insights')}
                        isSelected={selectedCard === 'revenue'}
                        showGraph={false}
                    />
                    <StatCard
                        title="Total Trips"
                        value={stats.totalTrips}
                        trend="up"
                        trendValue={stats.tripsTrend}
                        icon={Car}
                        themeColor="emerald"
                        onClick={() => handleCardClick('active_trips', 'Real-time Trips')}
                        isSelected={selectedCard === 'active_trips'}
                        showGraph={false}
                    />
                    <StatCard
                        title="New Users"
                        value={stats.newUsers}
                        trend="up"
                        trendValue={stats.usersTrend}
                        icon={Users}
                        themeColor="violet"
                        onClick={() => handleCardClick('activity_log', 'Platform Activity')}
                        isSelected={selectedCard === 'activity_log'}
                        showGraph={false}
                    />
                    <StatCard
                        title="Pending Approvals"
                        value={stats.pendingApprovals}
                        trend="down"
                        trendValue={stats.approvalsTrend}
                        icon={FileClock}
                        themeColor="amber"
                        onClick={() => handleCardClick('approvals', 'Pending Approvals')}
                        isSelected={selectedCard === 'approvals'}
                        showGraph={false}
                    />
                </div>

                {/* 3. Main Content Grid (Charts & Tables) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Column: Revenue Chart */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 relative transition-all duration-500 hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 group">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <LayoutGrid className="w-5 h-5 text-slate-400" />
                                </div>
                                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
                                    {timeRange === 'weekly' ? 'Weekly Portfolio' : timeRange === 'monthly' ? 'Monthly Performance' : 'Yearly Growth'}
                                </h3>
                            </div>

                            <div className="flex items-center gap-6">
                                {/* Legend Item like in image */}
                                <div className="hidden md:flex items-center gap-2">
                                    <div className="w-2 h-5 bg-[#10b981] rounded-full" />
                                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Earnings</span>
                                </div>

                                <div className="flex items-center gap-3 relative">
                                    <button
                                        onClick={() => setTimeMenuOpen(!timeMenuOpen)}
                                        className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition-all border border-slate-200 dark:border-slate-700 active:scale-95"
                                    >
                                        {timeRange === 'weekly' ? 'This Week' : timeRange === 'monthly' ? 'This Month' : 'This Year'}
                                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${timeMenuOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {timeMenuOpen && (
                                        <>
                                            <div
                                                className="fixed inset-0 z-10"
                                                onClick={() => setTimeMenuOpen(false)}
                                            />
                                            <div className="absolute top-full right-0 mt-2 w-32 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl py-1.5 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                                                <button
                                                    onClick={() => { setTimeRange('weekly'); setTimeMenuOpen(false); }}
                                                    className={`w-full px-3 py-2 text-left text-xs font-bold transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${timeRange === 'weekly' ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-900/20' : 'text-slate-600 dark:text-slate-400'}`}
                                                >
                                                    Weekly
                                                    {timeRange === 'weekly' && <div className="w-1 h-1 rounded-full bg-blue-600" />}
                                                </button>
                                                <button
                                                    onClick={() => { setTimeRange('monthly'); setTimeMenuOpen(false); }}
                                                    className={`w-full px-3 py-2 text-left text-xs font-bold transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${timeRange === 'monthly' ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-900/20' : 'text-slate-600 dark:text-slate-400'}`}
                                                >
                                                    Monthly
                                                    {timeRange === 'monthly' && <div className="w-1 h-1 rounded-full bg-blue-600" />}
                                                </button>
                                                <button
                                                    onClick={() => { setTimeRange('yearly'); setTimeMenuOpen(false); }}
                                                    className={`w-full px-3 py-2 text-left text-xs font-bold transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${timeRange === 'yearly' ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-900/20' : 'text-slate-600 dark:text-slate-400'}`}
                                                >
                                                    Yearly
                                                    {timeRange === 'yearly' && <div className="w-1 h-1 rounded-full bg-blue-600" />}
                                                </button>
                                            </div>
                                        </>
                                    )}

                                    <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-colors">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>


                        <div className={`transition-opacity duration-300 ${isRefreshing ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                            <EnhancedChart data={getCurrentData()} />
                        </div>

                        {/* Unified Concentric Analytical Module */}
                        <div className="pt-12 border-t border-slate-100 dark:border-slate-800 mt-10 pb-6">
                            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                                {/* Large Concentric Donut Chart */}
                                <div className="relative w-48 h-48 flex-shrink-0">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            {/* Tier 1: Net Profit Margin (Outer) */}
                                            <Pie
                                                data={[{ value: 75.2 }, { value: 24.8 }]}
                                                cx="50%" cy="50%"
                                                innerRadius={65} outerRadius={75}
                                                paddingAngle={0} dataKey="value" stroke="none"
                                                startAngle={90} endAngle={-270}
                                            >
                                                <Cell fill="url(#blueGradient)" />
                                                <Cell fill="#f1f5f9" className="dark:fill-slate-800" />
                                            </Pie>
                                            {/* Tier 2: Growth Index (Middle) */}
                                            <Pie
                                                data={[{ value: 60.5 }, { value: 39.5 }]}
                                                cx="50%" cy="50%"
                                                innerRadius={50} outerRadius={60}
                                                paddingAngle={0} dataKey="value" stroke="none"
                                                startAngle={90} endAngle={-270}
                                            >
                                                <Cell fill="url(#emeraldGradient)" />
                                                <Cell fill="#f1f5f9" className="dark:fill-slate-800" />
                                            </Pie>
                                            {/* Tier 3: Operational Fee (Inner) */}
                                            <Pie
                                                data={[{ value: 45.3 }, { value: 54.7 }]}
                                                cx="50%" cy="50%"
                                                innerRadius={35} outerRadius={45}
                                                paddingAngle={0} dataKey="value" stroke="none"
                                                startAngle={90} endAngle={-270}
                                            >
                                                <Cell fill="url(#violetGradient)" />
                                                <Cell fill="#f1f5f9" className="dark:fill-slate-800" />
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                        <LayoutGrid className="w-6 h-6 text-slate-300 dark:text-slate-600 mb-1" />
                                        <span className="text-[10px] font-bold text-slate-400">Index</span>
                                    </div>

                                    {/* Gradients Registry */}
                                    <svg width="0" height="0">
                                        <defs>
                                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#2563eb" /></linearGradient>
                                            <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#059669" /></linearGradient>
                                            <linearGradient id="violetGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#7c3aed" /></linearGradient>
                                        </defs>
                                    </svg>
                                </div>

                                {/* Integrated Legend & Trends */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-6 flex-1 max-w-2xl">
                                    <div className="group flex items-center justify-between gap-8 p-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]" />
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400">Net Profit Margin</p>
                                                <p className="text-lg font-bold text-slate-900 dark:text-white">24.8% <span className="text-[10px] text-emerald-500 ml-1">+2.4%</span></p>
                                            </div>
                                        </div>
                                        <div className="w-24 h-8 opacity-40 group-hover:opacity-100 transition-opacity">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={[30, 45, 35, 50, 40, 60, 45].map(v => ({ v }))}>
                                                    <Area type="monotone" dataKey="v" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} strokeWidth={1.5} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    <div className="group flex items-center justify-between gap-8 p-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400">Growth Index</p>
                                                <p className="text-lg font-bold text-slate-900 dark:text-white">39.5% <span className="text-[10px] text-emerald-500 ml-1">+5.2%</span></p>
                                            </div>
                                        </div>
                                        <div className="w-24 h-8 opacity-40 group-hover:opacity-100 transition-opacity">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={[20, 35, 25, 45, 30, 55, 40].map(v => ({ v }))}>
                                                    <Area type="monotone" dataKey="v" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={1.5} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    <div className="group flex items-center justify-between gap-8 p-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_8_rgba(139,92,246,0.4)]" />
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400">Operational Fee</p>
                                                <p className="text-lg font-bold text-slate-900 dark:text-white">54.7% <span className="text-[10px] text-red-500 ml-1">-1.8%</span></p>
                                            </div>
                                        </div>
                                        <div className="w-24 h-8 opacity-40 group-hover:opacity-100 transition-opacity">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={[50, 40, 45, 35, 40, 30, 35].map(v => ({ v }))}>
                                                    <Area type="monotone" dataKey="v" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={1.5} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {isRefreshing && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-slate-900 rounded-2xl z-20">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
                            </div>
                        )}

                    </div>

                    {/* Right Column: Recent Activity & Signups */}
                    <div className="flex flex-col gap-6 lg:w-96">
                        {/* 1. Live Fleet Status (Replaces Recent Registrations) */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col h-[520px] transition-all duration-500 hover:border-emerald-200 dark:hover:border-emerald-800 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 group">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Live Fleet</h3>
                                    <p className="text-xs text-slate-500 font-medium">Real-time driver status</p>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-full border border-emerald-100 dark:border-emerald-800">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                    </span>
                                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Live</span>
                                </div>
                            </div>

                            {/* Status Bar */}
                            <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                                    <span>Fleet Availability</span>
                                    <span className="text-slate-900 dark:text-white">142 Online</span>
                                </div>
                                <div className="w-full h-3 bg-white dark:bg-slate-900 rounded-full overflow-hidden flex shadow-inner">
                                    <div className="w-[45%] bg-blue-500"></div>
                                    <div className="w-[35%] bg-emerald-500"></div>
                                    <div className="w-[20%] bg-slate-300 dark:bg-slate-700"></div>
                                </div>
                                <div className="flex justify-between mt-3 text-[10px] font-bold text-slate-500">
                                    <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> On Trip (45%)</div>
                                    <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Idle (35%)</div>
                                    <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></div> Offline (20%)</div>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide space-y-4">
                                {activeDriversData.map((driver) => (
                                    <div
                                        key={driver.id}
                                        className="group cursor-pointer flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300 border border-transparent hover:border-slate-100 dark:hover:border-slate-700"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="relative">
                                                <img src={driver.avatar} alt={driver.name} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-sm" />
                                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center shadow-sm ${driver.status === 'On Trip' ? 'bg-blue-500' : driver.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-400'}`}>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-[13px] font-bold text-slate-900 dark:text-white leading-tight">{driver.name}</p>
                                                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{driver.car}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex flex-col items-end">
                                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full mb-1
                                                    ${driver.status === 'On Trip' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' :
                                                        driver.status === 'Online' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' :
                                                            'bg-slate-100 dark:bg-slate-800 text-slate-500'}
                                                `}>
                                                    {driver.status}
                                                </span>
                                                <p className="text-[10px] font-semibold text-slate-400">{driver.route}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => router.push('/admin/drivers')}
                                className="mt-4 w-full py-3 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 rounded-xl text-xs font-bold text-white transition-all shadow-lg shadow-slate-200 dark:shadow-none flex items-center justify-center gap-2 group"
                            >
                                View Fleet Map
                                <Car className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>

                        {/* 2. Recent Activity Card */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col h-[520px] transition-all duration-500 hover:border-violet-200 dark:hover:border-violet-800 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 group">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">System Activity</h3>
                                <button
                                    onClick={() => handleCardClick('activity', 'All Recent Activity')}
                                    className="text-sm text-blue-600 dark:text-blue-400 font-bold hover:underline transition-all"
                                >
                                    View All
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide space-y-4">
                                {activityData.map((item, index) => (
                                    <div
                                        key={index}
                                        onClick={() => item.target && router.push(item.target)}
                                        className="flex gap-4 items-center group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-3 rounded-2xl transition-all duration-300 cursor-pointer border border-transparent hover:border-slate-100/50 dark:hover:border-slate-800"
                                    >
                                        <div className="shrink-0 relative">
                                            <div className="w-11 h-11 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm">
                                                {item.type === 'rider' && <Users className="w-5 h-5" />}
                                                {item.type === 'driver' && <Car className="w-5 h-5" />}
                                                {item.type === 'trip' && <FileClock className="w-5 h-5" />}
                                                {item.type === 'financial' && <Wallet className="w-5 h-5" />}
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{item.action}</p>
                                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">
                                                by <span className="text-slate-700 dark:text-slate-300 font-bold">{item.user}</span> • {item.time}
                                            </p>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-all group-hover:translate-x-1" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
}
