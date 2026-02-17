import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import {
    FileText,
    Download,
    TrendingUp,
    TrendingDown,
    Filter,
    Calendar,
    ArrowRight,
    Users,
    Activity,
    AlertCircle,
    Clock,
    DollarSign,
    PieChart,
    BarChart2,
    CheckCircle,
    Brain,
    Target,
    Zap
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell, LineChart, Line, PieChart as RePieChart, Pie, Legend,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

// --- Mock Data ---

const PREDICTIVE_DEMAND = [
    { day: 'Mon', actual: 450, predicted: 480 },
    { day: 'Tue', actual: 520, predicted: 510 },
    { day: 'Wed', actual: 490, predicted: 530 },
    { day: 'Thu', actual: 580, predicted: 600 },
    { day: 'Fri', actual: 720, predicted: 750 },
    { day: 'Sat', actual: 850, predicted: 880 },
    { day: 'Sun', actual: 690, predicted: 700 },
];

const BEHAVIOR_DATA = [
    { name: 'Price too high', value: 35, color: '#8b5cf6' },
    { name: 'Driver delay', value: 25, color: '#ec4899' },
    { name: 'Changed mind', value: 20, color: '#6366f1' },
    { name: 'Found alt transport', value: 15, color: '#a855f7' },
    { name: 'Other', value: 5, color: '#cbd5e1' },
];

const SATISFACTION_TREND = [
    { month: 'Aug', score: 4.2 },
    { month: 'Sep', score: 4.4 },
    { month: 'Oct', score: 4.3 },
    { month: 'Nov', score: 4.6 },
    { month: 'Dec', score: 4.8 },
];

const DRIVER_METRICS = [
    { title: 'Driver Utilization', value: '85%', trend: '+5%', icon: Zap, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Avg Online Hours', value: '6.5h', trend: '+1.2h', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Avg Acceptance', value: '45s', trend: '-12s', icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Active Drivers', value: '142', trend: '+12', icon: Users, color: 'text-fuchsia-600', bg: 'bg-fuchsia-50' },
];

const RIDER_METRICS = [
    { title: 'New Signups', value: '1,250', trend: '+12%', icon: Users, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { title: 'Retention Rate', value: '72%', trend: '+2%', icon: Target, color: 'text-teal-600', bg: 'bg-teal-50' },
    { title: 'Avg Spend/Ride', value: '₹340', trend: '+₹15', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Avg Rating Given', value: '4.8', trend: '+0.1', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50' },
];

const BUSINESS_METRICS = [
    { title: 'Total Revenue', value: '₹8.4L', trend: '+15%', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Total Trips', value: '12.5k', trend: '+8%', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Active Users', value: '45k', trend: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Growth Rate', value: '18%', trend: '+2%', icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-50' },
];

// --- Components ---

const InsightCard = ({ title, value, trend, icon: Icon, color, bg }: any) => (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center shrink-0">
                <Icon className={`w-8 h-8 ${color}`} />
            </div>
            <div>
                <p className="text-slate-500 dark:text-slate-400 font-bold text-xs">{title}</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{value}</h3>
            </div>
        </div>
        <div className="mt-4 flex items-center gap-2 pl-1">
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : (trend.startsWith('-') && title.includes('Acceptance') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}`}>
                {trend}
            </span>
            <span className="text-xs text-slate-400">vs last month</span>
        </div>
    </div>
);

export default function AdminReportsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('insights');
    const [reportType, setReportType] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (router.query.type) {
            setReportType(router.query.type as string);
        }
        setTimeout(() => setLoading(false), 500);
    }, [router.query.type]);

    // Export Functions (Placeholder logic)
    const exportReport = (format: 'pdf' | 'csv') => {
        // ... (Export logic can be re-added or simulated)
        alert(`Exporting ${format.toUpperCase()} report...`);
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center min-h-[calc(100vh-100px)]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <Head>
                <title>Analytics Center | D-Drive</title>
            </Head>

            <div className="space-y-8 pb-12 animate-fade-in max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                                {reportType === 'driver' ? 'Driver Analytics' : reportType === 'rider' ? 'Rider User Insights' : 'Business Analytics'}
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-2">
                                <Brain className="w-4 h-4 text-purple-500" />
                                {reportType === 'driver' ? 'Operational Efficiency & Partner Stats' : 'User Behavior & Strategic Insights'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Insight Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {(reportType === 'driver' ? DRIVER_METRICS : reportType === 'rider' ? RIDER_METRICS : BUSINESS_METRICS).map((metric, idx) => (
                        <InsightCard key={idx} {...metric} />
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Predictive Analytics (2 Cols) */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        <div className="flex items-center justify-between mb-8 relative z-10">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <Target className="w-5 h-5 text-purple-600" /> Demand Forecasting
                                </h3>
                                <p className="text-sm text-slate-400 mt-1">Predicted ride volume vs actuals for the week</p>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-semibold">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Predicted</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-300"></span> Actual</span>
                            </div>
                        </div>

                        <div className="h-80 relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={PREDICTIVE_DEMAND}>
                                    <defs>
                                        <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} cursor={{ stroke: '#8b5cf6', strokeDasharray: '4 4' }} />
                                    <Area type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeWidth={3} fill="url(#colorPred)" activeDot={{ r: 6, strokeWidth: 0, fill: '#8b5cf6' }} />
                                    <Area type="monotone" dataKey="actual" stroke="#cbd5e1" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Purple Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    </div>

                    {/* Behavior Analytics (1 Col) */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                                <Activity className="w-5 h-5 text-pink-500" /> Cancellation Reasons
                            </h3>
                            <p className="text-sm text-slate-400 mb-6">Top reasons for ride cancellations</p>
                        </div>

                        <div className="flex flex-col h-full relative z-10">
                            <div className="h-48 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RePieChart>
                                        <Pie
                                            data={BEHAVIOR_DATA}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {BEHAVIOR_DATA.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                    </RePieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="text-center">
                                        <span className="text-2xl font-bold text-slate-900 dark:text-white block">15%</span>
                                        <span className="text-xs text-slate-400">Rate</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                                {BEHAVIOR_DATA.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pink Glow */}
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>
                    </div>

                </div>

                {/* Report Generation Section (Bottom) */}
                <div className="bg-slate-900 dark:bg-black rounded-3xl p-8 md:p-10 text-white shadow-2xl overflow-hidden relative">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Export Data Reports</h2>
                            <p className="text-slate-400 max-w-md">Generate comprehensive PDF or Excel reports for stakeholders.</p>

                            <div className="flex flex-wrap items-center gap-4 mt-8">
                                <button onClick={() => exportReport('pdf')} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl transition-all border border-white/10 font-medium">
                                    <FileText className="w-5 h-5 text-red-400" /> Download PDF
                                </button>
                                <button onClick={() => exportReport('csv')} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl transition-all border border-white/10 font-medium">
                                    <Download className="w-5 h-5 text-emerald-400" /> Export CSV
                                </button>
                            </div>
                        </div>

                        {/* Decoration */}
                        <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-xl bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
                                    <Brain className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <p className="font-bold">AI Insights Ready</p>
                                    <p className="text-xs text-slate-400">Analysis complete for last 30 days</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Background Decoration */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
                </div>

            </div>
        </AdminLayout>
    );
}
