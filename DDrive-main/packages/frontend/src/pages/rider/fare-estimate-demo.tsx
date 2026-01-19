import React, { useState } from 'react';
import Head from 'next/head';
import { FareEstimateCard } from '@/components/rider/booking/FareEstimateCard';

export default function FareEstimateDemo() {
    const [mockEstimate] = useState({
        distanceKm: 12.5,
        durationMin: 28,
        baseFare: 200,
        taxes: 45,
        total: 265,
        lineItems: [
            { label: 'Base Fare', amount: 200 },
            { label: 'Long Distance Surge', amount: 40 },
            { label: 'Taxes & Fees', amount: 45 },
            { label: 'Promo Discount', amount: 20, isDiscount: true },
        ]
    });

    const [paymentMethod, setPaymentMethod] = useState<{ type: 'cash' | 'card'; label: string; subLabel?: string } | undefined>({
        type: 'cash',
        label: 'Cash Payment',
        subLabel: 'Default Method'
    });

    const handlePaymentSelect = () => {
        // Toggle for demo purposes
        setPaymentMethod(prev =>
            prev?.type === 'cash'
                ? { type: 'card', label: 'Visa ending 4242', subLabel: 'Expires 12/28' }
                : { type: 'cash', label: 'Cash Payment', subLabel: 'Default Method' }
        );
        alert('Toggled Payment Method (Mock Action)');
    };

    const handleProceed = () => {
        alert('Ride Confirmed! Proceeding to matching...');
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <Head>
                <title>Fare Estimate Demo | D-Drive</title>
            </Head>

            <div className="w-full max-w-md space-y-4">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">Fare Estimate UI</h1>
                    <p className="text-slate-500">Review the fare breakdown structure</p>
                </div>

                <FareEstimateCard
                    estimate={mockEstimate}
                    paymentMethod={paymentMethod}
                    onPaymentMethodClick={handlePaymentSelect}
                    onProceed={handleProceed}
                />

                <p className="text-center text-xs text-slate-400 mt-4">
                    *Taxes include GST and platform fees
                </p>
            </div>
        </div>
    );
}
