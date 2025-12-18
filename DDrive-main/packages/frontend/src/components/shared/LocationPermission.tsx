import React, { useState, useEffect } from 'react';
import { MapPin, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface LocationPermissionProps {
    onPermissionGranted: (location: { lat: number; lng: number }) => void;
    onPermissionDenied?: () => void;
    appType?: 'rider' | 'driver';
}

export const LocationPermission: React.FC<LocationPermissionProps> = ({
    onPermissionGranted,
    onPermissionDenied,
    appType = 'rider'
}) => {
    const [permissionStatus, setPermissionStatus] = useState<'prompt' | 'granted' | 'denied' | 'loading'>('prompt');
    const [error, setError] = useState<string>('');

    const requestPermission = async () => {
        setPermissionStatus('loading');
        setError('');

        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            setPermissionStatus('denied');
            onPermissionDenied?.();
            return;
        }

        try {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    setPermissionStatus('granted');
                    onPermissionGranted(location);
                },
                (error) => {
                    let errorMessage = 'Unable to retrieve your location';

                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage = 'Location permission denied. Please enable location access in your browser settings.';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage = 'Location information is unavailable.';
                            break;
                        case error.TIMEOUT:
                            errorMessage = 'Location request timed out.';
                            break;
                    }

                    setError(errorMessage);
                    setPermissionStatus('denied');
                    onPermissionDenied?.();
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } catch (err) {
            setError('An unexpected error occurred');
            setPermissionStatus('denied');
            onPermissionDenied?.();
        }
    };

    if (permissionStatus === 'granted') {
        return null; // Don't show anything once permission is granted
    }

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className={`p-6 ${appType === 'driver' ? 'bg-emerald-600' : 'bg-blue-600'} text-white`}>
                    <div className="flex items-center justify-center mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <MapPin size={32} className="text-white" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-black text-center mb-2">
                        Enable Location Access
                    </h2>
                    <p className="text-sm text-white/90 text-center font-medium">
                        {appType === 'driver'
                            ? 'We need your location to connect you with nearby riders and navigate to pickup points'
                            : 'We need your location to find nearby drivers and provide accurate pickup details'}
                    </p>
                </div>

                {/* Content */}
                <div className="p-6">
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 rounded-xl flex items-start gap-3">
                            <AlertCircle size={20} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                            <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
                        </div>
                    )}

                    <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-xs font-black text-blue-600 dark:text-blue-400">1</span>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Accurate Matching</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                    {appType === 'driver'
                                        ? 'Get ride requests from nearby riders'
                                        : 'Find the closest available drivers'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-xs font-black text-blue-600 dark:text-blue-400">2</span>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Real-time Tracking</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                    Track your {appType === 'driver' ? 'route to the rider' : 'driver in real-time'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-xs font-black text-blue-600 dark:text-blue-400">3</span>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Safety & Security</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                    Share your trip location with trusted contacts
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Button
                            onClick={requestPermission}
                            disabled={permissionStatus === 'loading'}
                            className={`w-full py-4 text-base font-black rounded-xl shadow-lg ${appType === 'driver'
                                    ? 'bg-emerald-600 hover:bg-emerald-700'
                                    : 'bg-blue-600 hover:bg-blue-700'
                                } text-white transition-all`}
                        >
                            {permissionStatus === 'loading' ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Requesting Permission...
                                </span>
                            ) : (
                                'Allow Location Access'
                            )}
                        </Button>

                        {permissionStatus === 'denied' && (
                            <button
                                onClick={() => window.location.reload()}
                                className="w-full py-3 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                Try Again
                            </button>
                        )}
                    </div>

                    <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-4 font-medium">
                        Your location data is only used to provide ride services and is never shared without your consent.
                    </p>
                </div>
            </div>
        </div>
    );
};
