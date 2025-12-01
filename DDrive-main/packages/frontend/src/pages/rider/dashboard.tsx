import React from 'react';
import MapView from '@/components/map/MapView';
import { RideRequestForm } from '@/components/rider/RideRequestForm';

export default function RiderDashboard() {
    const [status, setStatus] = React.useState<'idle' | 'searching' | 'found'>('idle');

    const handleRequestRide = (pickup: string, dropoff: string) => {
        console.log('Ride requested:', { pickup, dropoff });
        setStatus('searching');

        // Simulate finding a driver
        setTimeout(() => {
            setStatus('found');
        }, 3000);
    };

    return (
        <div className="relative h-[calc(100vh-64px)] w-full">
            {/* Map Background */}
            <div className="absolute inset-0 z-0">
                <MapView
                    lat={37.7749}
                    lng={-122.4194}
                    zoom={13}
                    className="w-full h-full rounded-none"
                />
            </div>

            {/* Floating Request Form */}
            <div className="absolute top-4 left-4 z-10 w-full max-w-md px-4">
                {status === 'idle' && (
                    <RideRequestForm onRequestRide={handleRequestRide} />
                )}

                {status === 'searching' && (
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-blue mx-auto mb-4"></div>
                        <h3 className="text-xl font-semibold text-deep-blue">Finding a driver...</h3>
                        <p className="text-gray-500 mt-2">Please wait while we connect you.</p>
                    </div>
                )}

                {status === 'found' && (
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                                👨‍✈️
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-deep-blue">Driver Found!</h3>
                                <p className="text-sm text-gray-500">John is 5 mins away</p>
                            </div>
                        </div>
                        <div className="space-y-2 border-t pt-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Car</span>
                                <span className="font-medium">Toyota Camry (White)</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">License</span>
                                <span className="font-medium">ABC 1234</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setStatus('idle')}
                            className="w-full mt-6 bg-deep-blue text-white py-2 rounded-lg hover:opacity-90 transition-opacity"
                        >
                            Cancel Ride
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
