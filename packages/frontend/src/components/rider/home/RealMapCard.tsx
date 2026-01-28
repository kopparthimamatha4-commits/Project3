import React from 'react';
import dynamic from 'next/dynamic';
import { Maximize2 } from 'lucide-react';

const LeafletMap = dynamic(
    () => import('@/components/common/LeafletMap'),
    {
        ssr: false,
        loading: () => (
            <div className="h-full w-full bg-slate-100 dark:bg-slate-900 animate-pulse flex items-center justify-center">
                <span className="text-slate-400 font-medium">Loading Map...</span>
            </div>
        )
    }
);

interface RealMapCardProps {
    pickup?: any;
    dropoff?: any;
    drivers?: any[];
    assignedDriver?: any;
}

export const RealMapCard = (props: RealMapCardProps) => {
    return (
        <div className="h-full w-full relative overflow-hidden bg-slate-50 dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="absolute inset-0 z-0">
                {/* @ts-ignore - Dynamic components type check workaround */}
                <LeafletMap {...props} />
            </div>

            {/* Simple Overlay for context if needed, or keeping it clean as per "real google map" request */}
        </div>
    );
};
