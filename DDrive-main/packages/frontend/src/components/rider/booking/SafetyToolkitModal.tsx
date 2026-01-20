import React, { useState } from 'react';
import { FaShieldAlt, FaShareAlt, FaPhone, FaExclamationTriangle, FaTimes, FaUserShield } from 'react-icons/fa';

interface SafetyToolkitModalProps {
    isOpen: boolean;
    onClose: () => void;
    driverDetails?: any;
    currentLocation?: string;
}

export const SafetyToolkitModal: React.FC<SafetyToolkitModalProps> = ({ isOpen, onClose, driverDetails, currentLocation }) => {
    if (!isOpen) return null;

    const [emergencyTriggered, setEmergencyTriggered] = useState(false);

    const handleShareRide = () => {
        // Mock share
        if (navigator.share) {
            navigator.share({
                title: 'Ride Details',
                text: `I'm on a ride with ${driverDetails?.name || 'my driver'}. Tracking link: https://ddrive.app/track/123`,
            }).catch(console.error);
        } else {
            alert('Sharing link copied to clipboard!');
        }
    };

    const handleEmergency = () => {
        setEmergencyTriggered(true);
        // In real app, this would start a countdown before calling 100/911
    };

    return (
        <div className="fixed inset-0 z-[1000] flex items-end justify-center sm:items-center p-0 sm:p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in" onClick={onClose}></div>

            <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
                {/* Header */}
                <div className="bg-red-600 p-6 text-white text-center relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>

                    <FaUserShield size={40} className="mx-auto mb-3 text-white/90" />
                    <h2 className="text-xl font-black uppercase tracking-wider">Safety Toolkit</h2>
                    <p className="text-white/80 text-xs font-medium mt-1">We are here to help you, 24/7</p>

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                    >
                        <FaTimes size={14} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">

                    {/* Share Ride Details */}
                    <button
                        onClick={handleShareRide}
                        className="w-full bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all group"
                    >
                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                            <FaShareAlt />
                        </div>
                        <div className="text-left flex-1">
                            <h3 className="font-bold text-slate-800 dark:text-white text-sm">Share Ride Details</h3>
                            <p className="text-[10px] text-slate-500 font-medium">Share your live location with trusted contacts</p>
                        </div>
                    </button>

                    {/* Report an Issue */}
                    <button className="w-full bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all group">
                        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                            <FaExclamationTriangle />
                        </div>
                        <div className="text-left flex-1">
                            <h3 className="font-bold text-slate-800 dark:text-white text-sm">Report Safety Issue</h3>
                            <p className="text-[10px] text-slate-500 font-medium">Driver behavior, route deviation, or vehicle mismatch</p>
                        </div>
                    </button>

                    {/* Emergency Button */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                        {!emergencyTriggered ? (
                            <button
                                onClick={handleEmergency}
                                className="w-full bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border-2 border-red-100 dark:border-red-900/30 flex items-center gap-4 hover:bg-red-50 dark:hover:bg-red-900/10 hover:border-red-200 transition-all group"
                            >
                                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                                    <FaPhone className="animate-pulse" />
                                </div>
                                <div className="text-left flex-1">
                                    <h3 className="font-bold text-red-600 dark:text-red-400 text-sm">Emergency Assistance</h3>
                                    <p className="text-[10px] text-slate-500 font-medium">Call Police or Ambulance immediately</p>
                                </div>
                            </button>
                        ) : (
                            <div className="bg-red-600 text-white rounded-xl p-5 text-center animate-in zoom-in duration-300">
                                <h3 className="font-black text-xl mb-1">SOS ACTIVATED</h3>
                                <p className="text-xs opacity-90 mb-4">Calling emergency services in 3s...</p>
                                <button
                                    onClick={() => setEmergencyTriggered(false)}
                                    className="bg-white text-red-600 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-red-50"
                                >
                                    Cancel SOS
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-slate-50 dark:bg-black/20 p-4 text-center">
                    <p className="text-[10px] text-slate-400">
                        DeepDrive Safety Standards • 24/7 Support
                    </p>
                </div>
            </div>
        </div>
    );
};
