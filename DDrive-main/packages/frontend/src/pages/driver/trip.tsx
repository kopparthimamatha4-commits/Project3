import React, { useState } from 'react';
import { Phone, MapPin, Navigation, CheckCircle, User } from 'lucide-react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';

type TripStep = 'enroute' | 'arrived' | 'started' | 'ended';

export default function DriverTripPage() {
    const [tripStep, setTripStep] = useState<TripStep>('enroute');

    const handleAction = () => {
        switch (tripStep) {
            case 'enroute':
                setTripStep('arrived');
                break;
            case 'arrived':
                setTripStep('started');
                break;
            case 'started':
                setTripStep('ended');
                break;
            default:
                break;
        }
    };

    const getStatusInfo = () => {
        switch (tripStep) {
            case 'enroute':
                return { label: 'En Route', color: 'text-blue-600', bg: 'bg-blue-100', dot: 'bg-blue-500' };
            case 'arrived':
                return { label: 'Arrived', color: 'text-emerald-600', bg: 'bg-emerald-100', dot: 'bg-emerald-500' };
            case 'started':
                return { label: 'Trip Started', color: 'text-indigo-600', bg: 'bg-indigo-100', dot: 'bg-indigo-500' };
            case 'ended':
                return { label: 'Completed', color: 'text-slate-600', bg: 'bg-slate-100', dot: 'bg-slate-500' };
        }
    };

    const status = getStatusInfo();

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 flex flex-col gap-6">
                <div className="max-w-md mx-auto w-full flex flex-col gap-6 animate-fade-in">

                    {/* 2. Trip Status Header */}
                    <div
                        role="status"
                        className="rounded-xl bg-white shadow-sm p-4 flex items-center justify-between border border-slate-100"
                    >
                        <div>
                            <h1 className="text-lg font-semibold text-blue-900">Current Trip</h1>
                            <p className="text-sm text-slate-500">Order #TR-8832</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full flex items-center gap-2 ${status.bg}`}>
                            <span className={`h-2 w-2 rounded-full ${status.dot} animate-pulse`}></span>
                            <span className={`text-sm font-medium ${status.color}`}>{status.label}</span>
                        </div>
                    </div>

                    {/* 3. Rider Information */}
                    <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4 border border-slate-100 transition-all duration-200 hover:shadow-lg">
                        <div className="h-14 w-14 rounded-full bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-600 border-2 border-white shadow-sm">
                            <User className="w-6 h-6 text-slate-400" />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-slate-800">Alex Johnson</h2>
                            <div className="flex items-center gap-1 text-slate-500 text-sm mt-0.5">
                                <Phone className="w-3 h-3" />
                                <span>+1 (555) 012-3456</span>
                            </div>
                        </div>
                        <button className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors">
                            <Phone className="w-5 h-5" />
                        </button>
                    </div>

                    {/* 4. Mock Route Map */}
                    <div className="h-56 bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-slate-400 gap-2 overflow-hidden relative group">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <MapPin className="w-8 h-8 text-slate-300 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-sm font-medium">Mock Route Map Preview</span>
                    </div>

                    {/* 5. Driver Action Buttons */}
                    <div className="mt-auto pb-6">
                        {tripStep === 'enroute' && (
                            <button
                                onClick={handleAction}
                                aria-label="Reached pickup"
                                className="w-full py-4 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                            >
                                <Navigation className="w-5 h-5" />
                                Reached Pickup
                            </button>
                        )}

                        {tripStep === 'arrived' && (
                            <button
                                onClick={handleAction}
                                aria-label="Start trip"
                                className="w-full py-4 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                            >
                                <Navigation className="w-5 h-5" />
                                Start Trip
                            </button>
                        )}

                        {tripStep === 'started' && (
                            <button
                                onClick={handleAction}
                                aria-label="End trip"
                                className="w-full py-4 rounded-xl font-semibold text-white bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                            >
                                <CheckCircle className="w-5 h-5" />
                                End Trip
                            </button>
                        )}

                        {tripStep === 'ended' && (
                            <div className="text-center p-4 bg-slate-100 rounded-xl text-slate-500 font-medium border border-slate-200">
                                Trip Completed
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </>
    );
}

DriverTripPage.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
