import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { FaPhoneAlt, FaCommentAlt, FaTimes, FaStar, FaShieldAlt, FaKey, FaChevronDown } from 'react-icons/fa';

// Dynamic import for Leaflet Map to avoid SSR issues
const RouteMap = dynamic(() => import('@/components/common/RouteMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-100 animate-pulse rounded-lg flex items-center justify-center text-xs text-slate-400">Loading Map...</div>
});

interface MobileDriverMatchedProps {
    onCancel: () => void;
    onCall: () => void;
    onMessage: () => void;
    tripDetails?: any;
}

const CANCEL_REASONS = [
    "Driver asked to cancel",
    "Driver is asking for more money",
    "Driver is not moving",
    "Driver denied duty",
    "Changed my mind",
    "Booked another cab"
];

export const MobileDriverMatched: React.FC<MobileDriverMatchedProps> = ({ onCancel, onCall, onMessage, tripDetails }) => {
    // Mock Data
    const [mockDriverLocation, setMockDriverLocation] = useState({ lat: 17.442, lng: 78.376 });
    const pickup = tripDetails?.pickup || { lat: 17.4435, lng: 78.3772, name: 'Hitech City' };
    const dropoff = tripDetails?.dropoff || { lat: 17.4123, lng: 78.4382, name: 'Banjara Hills' };

    // State
    const [otp, setOtp] = useState<string>('');
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [cancelReason, setCancelReason] = useState<string | null>(null);

    // Generate random OTP on mount
    useEffect(() => {
        setOtp(Math.floor(1000 + Math.random() * 9000).toString());
    }, []);

    // Simulate driver movement
    useEffect(() => {
        const interval = setInterval(() => {
            setMockDriverLocation(prev => ({
                lat: prev.lat + (Math.random() - 0.5) * 0.0005,
                lng: prev.lng + (Math.random() - 0.5) * 0.0005
            }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleConfirmCancel = () => {
        // Here you would send the reason to the backend
        console.log("Cancelled with reason:", cancelReason);
        setShowCancelModal(false);
        onCancel();
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] relative bg-slate-50 font-sans">
            {/* 1. Map Section (Top 65%) */}
            <div className="absolute inset-0 bottom-[35%] bg-slate-100 z-10">
                <RouteMap
                    pickup={pickup}
                    dropoff={dropoff}
                    driverLocation={mockDriverLocation}
                />

                {/* Live ETA Badge */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur text-white px-3 py-1 rounded-full shadow-lg z-[400] text-[10px] font-bold animate-in fade-in slide-in-from-top duration-700">
                    Arriving in 5 min
                </div>
            </div>

            {/* 2. Driver Profile Panel (Bottom 35%) */}
            <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-white rounded-t-[1.5rem] shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.1)] px-5 py-4 z-20 flex flex-col justify-between">
                {/* Drag Handle */}
                <div className="w-8 h-1 bg-slate-200 rounded-full mx-auto -mt-1 mb-2 shrink-0"></div>

                {/* Status & OTP Header */}
                <div className="flex items-center justify-between mb-2 shrink-0">
                    <div>
                        <h2 className="text-sm font-bold text-slate-800">Driver Arriving</h2>
                        <p className="text-[10px] text-slate-400 font-medium">Please wait for Rajesh</p>
                    </div>

                    {/* OTP Display */}
                    <div className="flex items-center gap-2 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
                        <div className="text-[10px] font-bold text-slate-500 uppercase">OTP</div>
                        <div className="text-sm font-bold text-slate-900 tracking-widest">{otp}</div>
                    </div>
                </div>

                {/* Minimal Driver Info */}
                <div className="flex items-center gap-3 bg-white mb-2">
                    <div className="relative shrink-0">
                        <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden border border-slate-100">
                            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Driver" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-white p-[1px] rounded-full">
                            <div className="flex items-center justify-center bg-slate-900 text-white w-3.5 h-3.5 rounded-full text-[7px] font-bold">
                                4.9
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xs font-bold text-slate-800">Rajesh Kumar</h3>
                            <span className="text-[9px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">TS09 EA 4521</span>
                        </div>
                        <div className="text-[9px] text-slate-400 mt-0.5">
                            White Toyota Etios
                        </div>
                    </div>
                </div>

                {/* Minimal Action Grid */}
                <div className="grid grid-cols-4 gap-2 mt-auto">
                    {/* Message */}
                    <button onClick={onMessage} className="flex flex-col items-center gap-1 group">
                        <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-all">
                            <FaCommentAlt size={12} />
                        </div>
                        <span className="text-[8px] font-bold text-slate-400">Chat</span>
                    </button>

                    {/* Call */}
                    <button onClick={onCall} className="flex flex-col items-center gap-1 group">
                        <div className="w-9 h-9 rounded-full bg-green-50 border border-green-100 flex items-center justify-center text-green-600 group-hover:bg-green-500 group-hover:text-white transition-all">
                            <FaPhoneAlt size={12} />
                        </div>
                        <span className="text-[8px] font-bold text-slate-400">Call</span>
                    </button>

                    {/* Safety (Share) */}
                    <button className="flex flex-col items-center gap-1 group">
                        <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                            <FaShieldAlt size={12} />
                        </div>
                        <span className="text-[8px] font-bold text-slate-400">Safety</span>
                    </button>

                    {/* Cancel with Modal Trigger */}
                    <button onClick={() => setShowCancelModal(true)} className="flex flex-col items-center gap-1 group">
                        <div className="w-9 h-9 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all">
                            <FaTimes size={12} />
                        </div>
                        <span className="text-[8px] font-bold text-slate-400">Cancel</span>
                    </button>
                </div>
            </div>

            {/* Cancel Reason Modal */}
            {showCancelModal && (
                <div className="absolute inset-0 z-[500] bg-black/40 backdrop-blur-sm flex items-end justify-center animate-in fade-in duration-200">
                    <div className="bg-white w-full rounded-t-2xl p-5 animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-slate-900">Cancel Ride?</h3>
                            <button onClick={() => setShowCancelModal(false)} className="p-1 bg-slate-100 rounded-full text-slate-400">
                                <FaTimes size={10} />
                            </button>
                        </div>

                        <div className="space-y-2 mb-4">
                            {CANCEL_REASONS.map((reason) => (
                                <button
                                    key={reason}
                                    onClick={() => setCancelReason(reason)}
                                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${cancelReason === reason ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                                >
                                    {reason}
                                </button>
                            ))}
                        </div>

                        <button
                            disabled={!cancelReason}
                            onClick={handleConfirmCancel}
                            className="w-full bg-red-500 disabled:bg-slate-200 disabled:text-slate-400 text-white py-3 rounded-xl text-xs font-bold shadow-lg shadow-red-500/20 active:scale-[0.98] transition-all"
                        >
                            Cancel Ride
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
