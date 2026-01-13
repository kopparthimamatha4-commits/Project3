import React from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { ChevronLeft, CreditCard } from 'lucide-react';
import { WeeklyChart } from '@/components/driver/earnings/WeeklyChart';
import { RecentActivity } from '@/components/driver/earnings/RecentActivity';
import { EarningsStatCard } from '@/components/driver/earnings/EarningsStatCard';
import { FadeIn } from '@/components/shared/FadeIn';

import { PageContainer } from '@/components/shared/PageContainer';

// Brand Icons
import {
    CarIllustration,
    WalletIllustration,
    ClockIllustration,
    GiftIllustration,
    StarIllustration,
    ShieldIllustration
} from '@/components/ui/icons/EarningsIcons';

export default function DriverEarnings() {
    return (
        <PageContainer>

            {/* Header */}
            <FadeIn delay={0}>
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={() => window.location.href = '/driver/dashboard'}
                        className="p-2 rounded-full hover:bg-white hover:shadow-sm transition-all"
                    >
                        <ChevronLeft size={24} className="text-slate-600" />
                    </button>
                    <h1 className="text-2xl font-bold text-slate-900">Earnings</h1>
                    <div className="w-10"></div> {/* Spacer */}
                </div>
            </FadeIn>

            <div> {/* Removed max-w-md as container handles it now, or kept inner div for structure */}

                {/* 1. Today's Earnings (Hero) */}
                <FadeIn delay={100}>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm mb-6 flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1A3A86] to-[#20B59A]" />

                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Today's Balance</p>
                        <h2 className="text-5xl font-black text-[#1A3A86] mb-2 tracking-tight">₹2,450</h2>

                        {/* Daily Goal Progress */}
                        <div className="w-full max-w-[200px] mb-4">
                            <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
                                <span>GOAL: ₹3,000</span>
                                <span>82%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#20B59A] rounded-full transition-all duration-1000"
                                    style={{ width: '82%' }}
                                />
                            </div>
                        </div>

                        <button className="w-full py-4 rounded-xl bg-[#1A3A86] text-white font-bold text-lg shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
                            <CreditCard size={20} />
                            Instant Cash Out
                        </button>
                    </div>
                </FadeIn>

                {/* 2. Weekly Graph */}
                <FadeIn delay={200}>
                    <div className="mb-2">
                        <WeeklyChart />
                    </div>
                </FadeIn>

                {/* 3. Stats Feed Grid */}
                <div className="space-y-4">
                    {/* Activity Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        <FadeIn delay={300}>
                            <EarningsStatCard
                                icon={CarIllustration}
                                label="Trips"
                                value="12"
                                variant="compact"
                            />
                        </FadeIn>

                        <FadeIn delay={350}>
                            <EarningsStatCard
                                icon={ClockIllustration}
                                label="Online"
                                value="6h"
                                variant="compact"
                            />
                        </FadeIn>

                        <FadeIn delay={400}>
                            <EarningsStatCard
                                icon={StarIllustration}
                                label="Rating"
                                value="4.9"
                                variant="compact"
                            />
                        </FadeIn>

                        <FadeIn delay={450}>
                            <EarningsStatCard
                                icon={ShieldIllustration}
                                label="Acceptance"
                                value="95%"
                                variant="compact"
                            />
                        </FadeIn>
                    </div>

                    {/* Bonus Section - Highlighted */}
                    <FadeIn delay={500}>
                        <EarningsStatCard
                            icon={GiftIllustration}
                            label="Promotion Bonus"
                            value="₹100"
                            subValue="Active"
                            variant="highlight"
                        />
                    </FadeIn>
                </div>

                {/* 4. Recent Activity */}
                <div className="mt-8">
                    <FadeIn delay={600}>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Recent Activity</h3>
                        <RecentActivity />
                    </FadeIn>
                </div>
            </div>
        </PageContainer>
    );
}

DriverEarnings.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
