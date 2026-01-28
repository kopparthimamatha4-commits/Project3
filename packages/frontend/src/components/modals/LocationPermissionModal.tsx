import React, { useState } from 'react';
import { MapPin, Navigation, Shield } from 'lucide-react';

interface LocationPermissionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAllow: (location: GeolocationPosition) => void;
    onDeny: () => void;
}

export default function LocationPermissionModal({
    isOpen,
    onClose,
    onAllow,
    onDeny
}: LocationPermissionModalProps) {
    const [requesting, setRequesting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleAllow = () => {
        setRequesting(true);
        setError(null);

        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setRequesting(false);
                    onAllow(position);
                    onClose();
                },
                (error) => {
                    setRequesting(false);
                    setError('Unable to access location. Please enable location in browser settings.');
                    console.error('Geolocation error:', error);
                }
            );
        } else {
            setRequesting(false);
            setError('Geolocation is not supported by your browser.');
        }
    };

    const handleDeny = () => {
        onDeny();
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 w-full max-w-[340px] shadow-lg">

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

                {error && (
                    <div className="mx-4 mb-3 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                        <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
                    </div>
                )}

                <div className="p-4 pt-2 space-y-1.5">
                    <button
                        onClick={handleAllow}
                        disabled={requesting}
                        className="w-auto mx-auto block px-6 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                        {requesting ? (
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
                    <button
                        onClick={handleDeny}
                        disabled={requesting}
                        className="w-auto mx-auto block px-6 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
                    >
                        Not Now
                    </button>
                </div>

                <div className="px-4 pb-4">
                    <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                        🔒 Encrypted
                    </p>
                </div>
            </div>
        </div>
    );
}
