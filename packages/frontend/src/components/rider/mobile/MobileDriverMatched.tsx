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
        <div className="fixed inset-0 z-[100] bg-slate-50 font-sans flex flex-col">
            {/* 1. Map Section (Full Screen Background) */}
            <div className="absolute inset-0 z-0">
                <RouteMap
                    pickup={pickup}
                    dropoff={dropoff}
                    driverLocation={mockDriverLocation}
                />
            </div>

            {/* 2. Driver Profile Panel */}
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[1.5rem] shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] px-6 py-5 pb-8 z-20 animate-in slide-in-from-bottom duration-500">
                {/* Drag Handle */}
                <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto -mt-2 mb-4 shrink-0"></div>

                {/* Status & OTP Row */}
                <div className="flex items-start justify-between mb-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 tracking-tight">Driver Arriving</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold">5 min</div>
                            <p className="text-xs text-slate-500 font-medium">Rajesh in Toyota Etios</p>
                        </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 px-3 py-2 rounded-xl text-center min-w-[70px]">
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">OTP</div>
                        <div className="text-xl font-bold text-slate-900 tracking-widest leading-none mt-0.5">{otp}</div>
                    </div>
                </div>

                {/* Driver Info Minimal */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Driver" className="w-12 h-12 rounded-full object-cover border-2 border-slate-100" />
                        <div className="absolute -bottom-1 -right-1 bg-white p-[2px] rounded-full">
                            <div className="flex items-center justify-center bg-black text-white px-1.5 h-4 rounded-full text-[9px] font-bold gap-0.5">
                                4.9 <FaStar size={6} />
                            </div>
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-slate-900">Rajesh Kumar</h3>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">TS09 EA 4521</p>
                    </div>

                    {/* Key Actions Inline */}
                    <div className="flex gap-3">
                        <button onClick={onCall} className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center border border-green-100 hover:bg-green-100 transition-colors">
                            <FaPhoneAlt size={14} />
                        </button>
                        <button onClick={onMessage} className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 hover:bg-blue-100 transition-colors">
                            <FaCommentAlt size={14} />
                        </button>
                    </div>
                </div>

                {/* Secondary Actions Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 text-slate-600 font-bold text-xs border border-slate-100 hover:bg-slate-100 transition-colors">
                        <FaShieldAlt size={12} /> Safety Tools
                    </button>
                    <button onClick={() => setShowCancelModal(true)} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs border border-red-100 hover:bg-red-100 transition-colors">
                        <FaTimes size={12} /> Cancel Ride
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
