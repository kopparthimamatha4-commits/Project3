import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Button } from '@/components/ui/Button';
import { BarChart, TrendingUp, AlertTriangle, ThumbsUp, ThumbsDown, Star, ChevronRight, Info } from 'lucide-react';

export default function DriverPerformance() {
    const [timeRange, setTimeRange] = useState<'Weekly' | 'Monthly'>('Weekly');

    // Dummy Metrics
    const METRICS = {
        acceptanceRate: 94,
        cancellationRate: 2,
        rating: 4.85,
        earningsEfficiency: "₹450/hr"
    };

    const ScoreCard = ({ label, value, trend, color, subtext, icon }: any) => (
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between h-28 relative overflow-hidden group">
            {/* Decorative Blobs */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>
            <div className="relative z-10 flex flex-col justify-between h-full">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
                <div className="flex items-center gap-1">
                    {icon}
                    <p className={`text-2xl font-black ${color}`}>{value}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold text-slate-500">{subtext || trend}</span>
                </div>
            </div>
        </div>
    );


    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8">

                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Performance</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                                Track your stats and improve your driver score.
                            </p>
                        </div>
                        <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex text-xs font-bold">
                            {['Weekly', 'Monthly'].map(range => (
                                <button
                                    key={range}
                                    onClick={() => setTimeRange(range as any)}
                                    className={`px-4 py-2 rounded-lg transition-all ${timeRange === range ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'}`}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Score Cards Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <ScoreCard
                            label="Acceptance"
                            value={`${METRICS.acceptanceRate}%`}
                            trend="High"
                            color="text-emerald-500"
                            subtext="Top 10%"
                        />
                        <ScoreCard
                            label="Cancellation"
                            value={`${METRICS.cancellationRate}%`}
                            trend="Good"
                            color="text-emerald-500" // Low cancellation is good
                            subtext="Below Avg"
                        />
                        <ScoreCard
                            label="Driver Rating"
                            value={METRICS.rating.toString()}
                            trend="Stable"
                            color="text-yellow-500"
                            icon={<Star size={16} className="fill-current" />}
                        />
                        <ScoreCard
                            label="Efficiency"
                            value={METRICS.earningsEfficiency}
                            trend="Up"
                            color="text-blue-500"
                        />
                    </div>

                    {/* Analytics Chart Section (Visual Simulation) */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        {/* Decorative Blobs */}
                        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Earnings Consistency</h3>
                                <Button variant="ghost" size="sm" className="text-xs">View Report</Button>
                            </div>
                            {/* CSS Bar Chart Simulation */}
                            <div className="h-48 flex items-end justify-between gap-2">
                                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                                        <div className="relative w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg overflow-hidden h-full flex items-end">
                                            <div
                                                className="w-full bg-emerald-500 opacity-80 group-hover:opacity-100 transition-all duration-500 rounded-t-lg"
                                                style={{ height: `${h}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400">Day {i + 1}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dispute Intelligence */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Dispute Center</h3>
                                <p className="text-xs text-slate-500 mt-1">Resolve fare issues or report rude behavior</p>
                            </div>
                            <ChevronRight size={18} className="text-slate-400" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

DriverPerformance.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
