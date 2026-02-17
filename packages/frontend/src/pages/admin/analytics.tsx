import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Car, Users, Wallet, XCircle, BarChart3, Map } from 'lucide-react';
import { StatsCard } from '@/components/shared/StatsCard';
import { FadeIn } from '@/components/shared/FadeIn';
import { api } from '@/services/api';

import { AdminLayout } from '@/components/admin/layout/AdminLayout';

export default function AdminAnalyticsDashboard() {
    const [timeRange, setTimeRange] = React.useState<'weekly' | 'monthly'>('monthly');
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const data = await api.get('/admin/dashboard/stats');
            setStats(data.stats);
        } catch (err) {
            console.error('Failed to fetch analytics stats', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <AdminLayout>
            <Head>
                <title>Analytics Dashboard | Admin Portal</title>
            </Head>

            <div className="space-y-8">
                {/* Header */}
                <FadeIn>
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h1>
                        <p className="text-slate-500">Real-time platform insights and performance metrics</p>
                    </div>
                </FadeIn>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FadeIn delay={100}>
                        <StatsCard
                            title="Total Rides"
                            value={loading ? '...' : (stats?.totalBookings || '0').toLocaleString()}
                            icon={Car}
                            trend={{ value: "+12.5%", isPositive: true }}
                            iconColor="text-[#1A3A86]"
                            iconBg="bg-blue-50"
                        />
                    </FadeIn>
                    <FadeIn delay={150}>
                        <StatsCard
                            title="Active Drivers"
                            value={loading ? '...' : (stats?.activeDrivers || '0').toLocaleString()}
                            icon={Users}
                            trend={{ value: "+5.2%", isPositive: true }}
                            iconColor="text-emerald-600"
                            iconBg="bg-emerald-50"
                        />
                    </FadeIn>
                    <FadeIn delay={200}>
                        <StatsCard
                            title="Total Revenue"
                            value={loading ? '...' : `₹${(stats?.totalRevenue || 0).toLocaleString()}`}
                            icon={Wallet}
                            trend={{ value: "+8.1%", isPositive: true }}
                            iconColor="text-amber-600"
                            iconBg="bg-amber-50"
                        />
                    </FadeIn>
                    <FadeIn delay={250}>
                        <StatsCard
                            title="Cancellations"
                            value={loading ? '...' : (stats?.cancelledBookings || '0').toLocaleString()}
                            icon={XCircle}
                            trend={{ value: "-0.5%", isPositive: true }}
                            iconColor="text-red-500"
                            iconBg="bg-red-50"
                        />
                    </FadeIn>
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Chart Placeholder */}
                    <FadeIn delay={300} className="lg:col-span-2">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 h-96 flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">Revenue Growth</h3>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setTimeRange('weekly')}
                                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${timeRange === 'weekly'
                                            ? 'bg-[#1A3A86] text-white'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                            }`}
                                    >
                                        Weekly
                                    </button>
                                    <button
                                        onClick={() => setTimeRange('monthly')}
                                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${timeRange === 'monthly'
                                            ? 'bg-[#1A3A86] text-white'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                            }`}
                                    >
                                        Monthly
                                    </button>
                                </div>
                            </div>

                            {/* Visual Placeholder for Chart */}
                            <div className="flex-1 bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center p-4">
                                <BarChart3 size={48} className="text-slate-300 dark:text-slate-700 mb-2" />
                                <p className="text-slate-400 font-medium">{timeRange === 'weekly' ? 'Weekly' : 'Monthly'} Revenue Chart Placeholder</p>
                                <p className="text-xs text-slate-400 mt-1">Implement Chart.js or Recharts here</p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Secondary Placeholder */}
                    <FadeIn delay={350}>
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 h-96 flex flex-col">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-6">Ride Status</h3>
                            <div className="flex-1 bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center p-4 relative overflow-hidden">
                                {/* Simple donut representation */}
                                <div className="w-40 h-40 rounded-full border-[16px] border-slate-200 dark:border-slate-800 border-t-[#1A3A86] border-r-[#20B59A] flex items-center justify-center">
                                    <span className="text-xs text-slate-400 font-medium text-center">Distribution<br />Chart</span>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>

                {/* Heatmap Section */}
                <FadeIn delay={400}>
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 h-[500px] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">City-wise Demand Heatmap</h3>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Map size={16} />
                                <span>Live View</span>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="flex-1 bg-[#E5E9F2] dark:bg-slate-950 rounded-xl relative overflow-hidden group">
                            {/* Abstract Map Background Simulation */}
                            <div className="absolute inset-0 opacity-30">
                                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-300 rounded-full blur-3xl"></div>
                                <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-indigo-300 rounded-full blur-3xl"></div>
                            </div>

                            {/* Grid Lines */}
                            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.2 }}></div>

                            {/* Heatmap Hotspots Simulation */}
                            <div className="absolute top-1/3 left-1/3 w-24 h-24 bg-red-500/20 rounded-full blur-xl animate-pulse"></div>
                            <div className="absolute top-1/3 left-1/3 w-4 h-4 bg-red-500/80 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.6)]"></div>

                            <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-amber-500/20 rounded-full blur-xl"></div>
                            <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-amber-500/70 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.5)]"></div>

                            <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-[#1A3A86]/20 rounded-full blur-xl"></div>
                            <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-[#1A3A86]/70 rounded-full shadow-[0_0_20px_rgba(26,58,134,0.5)]"></div>

                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700">
                                    <p className="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2">
                                        <Map size={18} className="text-[#1A3A86]" /> Interactive Heatmap Integration
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </AdminLayout>
    );
}
