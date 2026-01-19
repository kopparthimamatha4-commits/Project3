import React from 'react';
import { Home } from 'lucide-react';
import { CompletionHeader } from '@/components/rider/trip-completed/CompletionHeader';
import { FareBreakdown } from '@/components/rider/trip-completed/FareBreakdown';
import { PaymentSection } from '@/components/rider/trip-completed/PaymentSection';
import { RateDriver } from '@/components/rider/trip-completed/RateDriver';

// --- Brand Colors ---
const COLORS = {
    lightGray: '#F4F4F4',
    textGray: '#6B7280',
};

// --- Interfaces ---
interface TripDetails {
    id: string;
    date: string;
    driverName: string;
    vehicle: string;
    total: string;
    baseFare: string;
    distanceCharge: string;
    timeCharge: string;
    serviceFee: string;
    paymentMethod: string;
}

// Mock Data
const MOCK_TRIP: TripDetails = {
    id: 'TRIP-12345',
    date: 'Mon, 12 Aug - 10:30 AM',
    driverName: 'Michael R.',
    vehicle: 'Toyota Prius (White)',
    total: '350',
    baseFare: '50',
    distanceCharge: '200',
    timeCharge: '70',
    serviceFee: '30',
    paymentMethod: 'Visa •••• 4242',
};

import { PageContainer } from '@/components/shared/PageContainer';

export default function TripCompletedPage() {
    return (
        <PageContainer
            className="flex justify-center items-start pt-8 pb-12"
        >
            <div className="w-full flex flex-col items-center">

                {/* 1. Completion Animation */}
                <CompletionHeader />

                {/* 2. Fare Breakdown */}
                <FareBreakdown
                    total={MOCK_TRIP.total}
                    baseFare={MOCK_TRIP.baseFare}
                    distanceCharge={MOCK_TRIP.distanceCharge}
                    timeCharge={MOCK_TRIP.timeCharge}
                    serviceFee={MOCK_TRIP.serviceFee}
                />

                {/* 3. Payment Status & Receipt */}
                <PaymentSection
                    method={MOCK_TRIP.paymentMethod}
                    onDownloadReceipt={() => alert("Receipt Downloaded")}
                />

                {/* 4. Rate Driver UI */}
                <RateDriver
                    driverName={MOCK_TRIP.driverName}
                    onSubmit={(rating, feedback) => alert(`Rating: ${rating}, Feedback: ${feedback}`)}
                />

                {/* Bottom Action */}
                <button
                    className="mt-4 text-sm font-semibold flex items-center gap-2 hover:underline animate-in fade-in duration-1000 delay-500"
                    style={{ color: COLORS.textGray }}
                    onClick={() => window.location.href = '/'}
                >
                    <Home size={16} />
                    Back to Home
                </button>
            </div>
        </PageContainer >
    );
}
