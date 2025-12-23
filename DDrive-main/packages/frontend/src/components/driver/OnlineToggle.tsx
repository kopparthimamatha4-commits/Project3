import React from 'react';
import { Power } from 'lucide-react';
import { useDriverStatus } from '@/hooks/useDriverStatus';
import LocationPermissionModal from '@/components/modals/LocationPermissionModal';

interface OnlineToggleProps {
    driverId: string;
}

export default function OnlineToggle({ driverId }: OnlineToggleProps) {
    const {
        status,
        loading,
        error,
        showLocationModal,
        setShowLocationModal,
        toggleStatus,
        handleLocationPermissionGranted,
        handleLocationPermissionDenied
    } = useDriverStatus(driverId);

    const isOnline = status === 'online';

    return (
        <>
            {/* Online/Offline Toggle Button */}
            <button
                onClick={toggleStatus}
                disabled={loading}
                className={`
                    relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300
                    flex items-center gap-2 min-w-[120px] justify-center
                    ${isOnline
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/30'
                        : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }
                    ${loading ? 'opacity-50 cursor-not-allowed' : ''}
                `}
            >
                {loading ? (
                    <>
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        <span>Updating...</span>
                    </>
                ) : (
                    <>
                        <div className={`
                            w-2 h-2 rounded-full
                            ${isOnline ? 'bg-white animate-pulse' : 'bg-slate-500 dark:bg-slate-400'}
                        `}></div>
                        <span>{isOnline ? 'Online' : 'Offline'}</span>
                        <Power size={16} />
                    </>
                )}
            </button>

            {/* Status Text */}
            <div className="text-xs text-center mt-1">
                {isOnline ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        🟢 Receiving ride requests
                    </span>
                ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                        ⚫ Not receiving requests
                    </span>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="mt-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                    <p className="text-xs text-red-600 dark:text-red-400 text-center">{error}</p>
                </div>
            )}

            {/* Location Permission Modal */}
            <LocationPermissionModal
                isOpen={showLocationModal}
                onClose={() => setShowLocationModal(false)}
                onAllow={handleLocationPermissionGranted}
                onDeny={handleLocationPermissionDenied}
            />
        </>
    );
}
