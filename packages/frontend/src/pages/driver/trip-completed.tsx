import React from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { DriverCompletionHeader } from '@/components/driver/trip-completed/DriverCompletionHeader';
import { EarningsSummary } from '@/components/driver/trip-completed/EarningsSummary';
import { RateRider } from '@/components/driver/trip-completed/RateRider';
import { EarningsUpdate } from '@/components/driver/trip-completed/EarningsUpdate';

const MOCK_TRIP = {
    totalEarnings: '₹145',
    baseFare: '₹100',
    distance: '₹35',
    time: '₹10',
    tips: '₹20'
};

export default function DriverTripPage() {
    return (
        <PageContainer className="flex justify-center items-start pt-8 pb-12">
            <div className="w-full flex flex-col items-center">

                {/* 1. Header Animation */}
                <DriverCompletionHeader />

                {/* 2. Earnings Summary */}
                <EarningsSummary
                    totalEarnings={MOCK_TRIP.totalEarnings}
                    baseFare={MOCK_TRIP.baseFare}
                    distanceCharge={MOCK_TRIP.distance}
                    timeCharge={MOCK_TRIP.time}
                    tips={MOCK_TRIP.tips}
                />

                {/* 3. Rider Feedback */}
                <RateRider
                    riderName="Alex Johnson"
                    onSubmit={(r, f) => console.log(r, f)}
                />

                {/* 4. Earnings Update */}
                <EarningsUpdate
                    currentBalance="₹4,250"
                    addedAmount="₹145"
                    onClick={() => window.location.href = '/driver/earnings'}
                />

                {/* 5. Finish Action */}
                <button
                    onClick={() => window.location.href = '/driver/dashboard'}
                    className="w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                    style={{ backgroundColor: '#1A3A86' }} // deepBlue
                >
                    Finish & Go Online
                </button>

            </div>
        </PageContainer>
    );
}

DriverTripPage.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
