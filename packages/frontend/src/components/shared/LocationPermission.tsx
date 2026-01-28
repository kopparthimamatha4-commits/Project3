import React, { useState } from 'react';
import { MapPin, Navigation, Shield } from 'lucide-react';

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
        return null;
    }

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
            {/* Small Modal Card - Normal Background, Light Rounded */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 w-full max-w-[340px] shadow-lg mx-4">

                {/* Header - Compact */}
                <div className="p-4 pb-3 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mx-auto mb-2">
                        <MapPin size={20} className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                        Enable Location
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                        Required to receive ride requests
                    </p>
                </div>

                {/* Benefits - Normal Background, Light Green Glass on Hover */}
                <div className="px-4 pb-3 space-y-1">
                    <div className="flex items-center gap-2 p-2 rounded-lg transition-all duration-300 hover:bg-emerald-50/60 hover:backdrop-blur-sm dark:hover:bg-emerald-900/10 group cursor-pointer">
                        <div className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">
                            <Navigation size={12} className="text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-xs text-slate-700 dark:text-slate-300">Nearby ride requests</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg transition-all duration-300 hover:bg-emerald-50/60 hover:backdrop-blur-sm dark:hover:bg-emerald-900/10 group cursor-pointer">
                        <div className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">
                            <MapPin size={12} className="text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-xs text-slate-700 dark:text-slate-300">Navigate to pickups</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg transition-all duration-300 hover:bg-emerald-50/60 hover:backdrop-blur-sm dark:hover:bg-emerald-900/10 group cursor-pointer">
                        <div className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">
                            <Shield size={12} className="text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-xs text-slate-700 dark:text-slate-300">Share trip location</span>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mx-4 mb-3 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                        <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
                    </div>
                )}

                {/* Actions - Small Simple Buttons */}
                <div className="p-4 pt-2 space-y-1.5">
                    <button
                        onClick={requestPermission}
                        disabled={permissionStatus === 'loading'}
                        className="w-auto mx-auto block px-6 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                        {permissionStatus === 'loading' ? (
                            <>
                                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Requesting...
                            </>
                        ) : (
                            <>
                                <MapPin size={12} />
                                Allow Location
                            </>
                        )}
                    </button>
                    {permissionStatus === 'denied' && (
                        <button
                            onClick={() => window.location.reload()}
                            className="w-auto mx-auto block px-6 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
                        >
                            Try Again
                        </button>
                    )}
                </div>

                {/* Privacy Note */}
                <div className="px-4 pb-4">
                    <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                        🔒 Encrypted
                    </p>
                </div>
            </div>
        </div>
    );
};
