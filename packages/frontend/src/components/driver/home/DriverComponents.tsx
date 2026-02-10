import React from 'react';
import { FaPowerOff, FaMapMarkerAlt, FaStar, FaExchangeAlt, FaUser } from 'react-icons/fa';

// Helper to calculate distance
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
};

/**
 * DriverOnlineIdle
 * Initial Screen: Waiting for requests
 */
export const DriverOnlineIdle = ({ onGoOffline }: { onGoOffline: () => void }) => {
    return (
        <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50 animate-in fade-in duration-500">
            {/* Top Bar - Minimal */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider">ONLINE</span>
                </div>
                <button
                    onClick={onGoOffline}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-500 transition-colors"
                >
                    <FaPowerOff size={12} />
                </button>
            </div>

            {/* Center Content - Radar Animation */}
            <div className="flex-1 flex flex-col items-center justify-center -mt-10">
                <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                    <div className="absolute inset-0 bg-emerald-500/5 rounded-full animate-ping duration-[3000ms]"></div>
                    <div className="absolute inset-8 bg-emerald-500/10 rounded-full animate-ping duration-[3000ms] delay-500"></div>

                    <div className="relative z-10 flex items-center justify-center">
                        <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                </div>

                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 tracking-wide">Finding requests...</h3>
                <p className="text-[10px] text-slate-400 mt-1">Stay in high demand areas</p>
            </div>
        </div>
    );
}

/**
 * DriverIncomingRequest
 * Quick decision screen - Refined Minimal
 */
export const DriverIncomingRequest = ({ request, onAccept, onReject, currentLocation }: any) => {
    const [timeLeft, setTimeLeft] = React.useState(20);

    const distanceAway = (currentLocation && request?.pickup?.lat && request?.pickup?.lng)
        ? calculateDistance(currentLocation.lat, currentLocation.lng, request.pickup.lat, request.pickup.lng) + ' km'
        : (request?.pickup?.distance || 'Nearby');

    React.useEffect(() => {
        if (timeLeft <= 0) {
            onReject();
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, onReject]);

    const progress = (timeLeft / 20) * 100;

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            {/* Countdown Progress Bar */}
            <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
                <div
                    className="h-full bg-amber-500 transition-all duration-1000 ease-linear"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Minimal Status Header */}
            <div className="px-5 py-4 flex flex-col items-center">
                <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">
                        {request?.vehicleType ? `${request.vehicleType} Request` : 'Incoming Request'} &bull; {timeLeft}s
                    </span>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 px-8 flex flex-col">

                {/* Rider Info - Left Aligned */}
                <div className="flex items-center gap-3 mb-6">
                    <img
                        src={request?.passenger?.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                        className="w-12 h-12 rounded-full object-cover grayscale opacity-80"
                        alt="Passenger"
                    />
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-none mb-1">{request?.rider?.name || "Rider"}</h3>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-medium text-slate-500">{request?.passenger?.rating || "4.8"}★</span>
                            <span className="text-[10px] text-slate-300">•</span>
                            <span className="text-[10px] font-medium text-slate-500">Cash</span>
                        </div>
                    </div>
                </div>

                {/* Fare Display - Minimal */}
                <div className="mb-8">
                    <div className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">₹{request?.fare || "240"}</div>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Est. Fare</p>
                </div>

                {/* Journey Timeline - Perfect Alignment */}
                <div className="relative pl-2 space-y-6">


                    {/* Pickup Node */}
                    <div className="relative z-10">
                        <div className="flex items-start gap-4">
                            {/* Icon */}
                            <div className="w-[13px] h-[13px] rounded-full bg-white dark:bg-slate-900 border-[3px] border-emerald-500 z-10 mt-0.5"></div>

                            {/* Content */}
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Pickup</span>
                                    <span className="text-xs font-mono text-emerald-600 font-bold bg-emerald-50 px-1.5 rounded">{distanceAway}</span>
                                </div>
                                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                                    {request?.pickup?.address}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dropoff Node */}
                    <div className="relative z-10">
                        <div className="flex items-start gap-4">
                            {/* Icon */}
                            <div className="w-[13px] h-[13px] rounded-full bg-white dark:bg-slate-900 border-[3px] border-red-500 z-10 mt-0.5"></div>

                            {/* Content */}
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Dropoff</span>
                                </div>
                                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                                    {request?.dropoff?.address}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Actions - Balanced */}
            <div className="p-4 pb-6 bg-white dark:bg-slate-900">
                <div className="grid grid-cols-2 gap-3">
                    {/* Cancel Button - Grey with Red Border */}
                    <button
                        onClick={onReject}
                        className="h-10 flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 border border-red-200 text-slate-500 rounded-lg text-sm font-semibold transition-colors"
                    >
                        <span className="text-lg leading-none">&times;</span>
                        <span>Reject</span>
                    </button>

                    {/* Accept Button - Emerald (Sidebar Hover Color) */}
                    <button
                        onClick={onAccept}
                        className="h-10 flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold cursor-pointer"
                    >
                        Accept Request
                    </button>
                </div>
            </div>
        </div>
    );
}

/**
 * DriverPickupNavigation
 * Driver En-Route Screen
 */
export const DriverPickupNavigation = ({ ride, onNavigate, onCall, onMessage, onCancel, onArrive }: any) => {
    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            {/* 1. Status Label - Minimal */}
            <div className="px-5 py-6 flex flex-col items-center border-b border-transparent">
                <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">On the way to pickup</span>
                </div>
            </div>

            {/* 2. Main Content - Information */}
            <div className="flex-1 px-8 flex flex-col pt-10">
                <div className="flex flex-col items-center text-center">
                    <img
                        src={ride?.passenger?.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                        className="w-16 h-16 rounded-full object-cover grayscale opacity-90 mb-4 shadow-sm"
                        alt="Passenger"
                    />
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{ride?.passenger?.name || "Rider"}</h2>

                    <div className="flex items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-full max-w-full">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate">{ride?.pickup?.address}</p>
                    </div>

                    {/* Dev Button: Simulate Arrival (Keep for manual testing if needed, but remove auto) */}
                    <button
                        onClick={onArrive}
                        className="mt-12 px-5 py-1.5 bg-slate-100 text-slate-400 rounded-full text-[10px] font-bold hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                    >
                        Simulate Arrival (Dev)
                    </button>
                </div>
            </div>

            {/* 3. Bottom Actions - Simple Row */}
            <div className="p-6 bg-white dark:bg-slate-900">
                <div className="grid grid-cols-3 gap-4">
                    {/* Call */}
                    <button onClick={onCall} className="h-12 flex flex-col items-center justify-center gap-1 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                        <FaUser className="text-slate-400 group-hover:text-slate-600" size={14} />
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600 uppercase">Call</span>
                    </button>

                    {/* Message */}
                    <button onClick={onMessage} className="h-12 flex flex-col items-center justify-center gap-1 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                        <FaExchangeAlt className="text-slate-400 group-hover:text-slate-600" size={14} />
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600 uppercase">Chat</span>
                    </button>

                    {/* Cancel */}
                    <button onClick={onCancel} className="h-12 flex flex-col items-center justify-center gap-1 bg-red-50 hover:bg-red-100 rounded-xl transition-colors group">
                        <span className="text-lg leading-none text-red-400 group-hover:text-red-500">&times;</span>
                        <span className="text-[10px] font-bold text-red-400 group-hover:text-red-500 uppercase">Cancel</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

/**
 * DriverOTPVerification
 * Verify Rider OTP to start trip
 */
export const DriverOTPVerification = ({ onVerify, onCancel }: any) => {
    const [otp, setOtp] = React.useState<string[]>(new Array(4).fill(""));

    const handleChange = (element: HTMLInputElement, index: number) => {
        if (isNaN(Number(element.value))) return false;

        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

        // Focus next input
        if (element.nextSibling) {
            (element.nextSibling as HTMLInputElement).focus();
        }
    };

    const handleStart = () => {
        onVerify(otp.join(""));
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            {/* 1. Header - Minimal */}
            <div className="px-5 py-6 flex flex-col items-center border-b border-transparent">
                <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2 w-2">
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-900 dark:bg-white"></span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-900 dark:text-white uppercase tracking-widest">Verify Rider OTP</span>
                </div>
            </div>

            {/* 2. OTP Input - Centered */}
            <div className="flex-1 flex flex-col items-center justify-center px-8 -mt-10">
                <p className="text-sm text-slate-500 mb-8 text-center">Ask rider for the offset 4-digit PIN</p>

                <div className="flex gap-3 mb-10">
                    {otp.map((data, index) => {
                        return (
                            <input
                                className="w-12 h-14 bg-slate-50 border border-slate-200 rounded-xl text-center text-2xl font-bold focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                type="text"
                                name="otp"
                                maxLength={1}
                                key={index}
                                value={data}
                                onChange={e => handleChange(e.target, index)}
                                onFocus={e => e.target.select()}
                            />
                        );
                    })}
                </div>
            </div>

            {/* 3. Bottom Actions */}
            <div className="p-6 bg-white dark:bg-slate-900 space-y-3">
                <button
                    onClick={handleStart}
                    className="w-full h-12 bg-emerald-600 text-white rounded-xl font-bold text-sm tracking-wide hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
                >
                    Start Ride
                </button>
                <button
                    onClick={onCancel}
                    className="w-full h-10 text-slate-400 font-bold text-xs uppercase tracking-wider hover:text-red-500 transition-colors"
                >
                    Cancel Ride
                </button>
            </div>
        </div>
    );
}

/**
 * DriverRideInProgress
 * Step 6: Ride in Progress
 */
export const DriverRideInProgress = ({ ride, onComplete, onCall, onHelp }: any) => {
    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            {/* Header */}
            <div className="px-5 py-6 flex flex-col items-center border-b border-transparent">
                <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Ride in Progress</span>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-8 flex flex-col pt-10">
                <div className="flex flex-col items-center text-center">
                    <img
                        src={ride?.passenger?.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                        className="w-16 h-16 rounded-full object-cover grayscale opacity-90 mb-4 shadow-sm"
                        alt="Passenger"
                    />
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{ride?.passenger?.name || "Rider"}</h2>

                    <div className="flex items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-full max-w-full">
                        <div className="w-2 h-2 rounded-full bg-red-400 shrink-0"></div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate">{ride?.dropoff?.address || "Destination"}</p>
                    </div>

                    <button
                        onClick={onComplete}
                        className="mt-12 opacity-50 text-[10px] uppercase font-bold text-slate-400 hover:text-emerald-500 border border-slate-200 px-3 py-1 rounded-full"
                    >
                        [Dev: End Ride]
                    </button>
                </div>
            </div>

            {/* Actions */}
            <div className="p-6 bg-white dark:bg-slate-900">
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={onCall} className="h-12 flex flex-col items-center justify-center gap-1 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                        <FaUser className="text-slate-400 group-hover:text-slate-600" size={14} />
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600 uppercase">Call</span>
                    </button>
                    <button onClick={onHelp} className="h-12 flex flex-col items-center justify-center gap-1 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                        <span className="text-lg font-bold text-slate-400 group-hover:text-slate-600">?</span>
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600 uppercase">Help</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

/**
 * DriverArrivedDestination
 * Step 7: Arrived at Destination
 */
export const DriverArrivedDestination = ({ ride, onProceedToPayment }: any) => {
    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-6">
                    <FaMapMarkerAlt className="text-emerald-500 text-2xl" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Arrived at Destination</h2>
                <p className="text-xs text-slate-500 font-medium mb-8">Collect payment from rider</p>

                <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">₹{ride?.fare || "0"}</div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">{ride?.paymentType || "CASH"}</p>

                <button
                    onClick={onProceedToPayment}
                    className="mt-12 px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 transition-colors"
                >
                    Request Payment
                </button>
            </div>
        </div>
    );
}

/**
 * DriverPaymentConfirmation
 * Step 8: Confirm Payment
 */
export const DriverPaymentConfirmation = ({ ride, onConfirm }: any) => {
    const [method, setMethod] = React.useState('cash');

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            <div className="px-5 py-6 flex flex-col items-center border-b border-transparent">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Confirm Payment</h3>
            </div>

            <div className="flex-1 px-6 flex flex-col pt-4">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 text-center mb-6">
                    <div className="text-3xl font-extrabold text-slate-900 dark:text-white">₹{ride?.fare || "0"}</div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Total Amount</p>
                </div>

                <div className="space-y-3">
                    <button
                        onClick={() => setMethod('cash')}
                        className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${method === 'cash' ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-100 bg-white'}`}
                    >
                        <span className="text-sm font-bold text-slate-700">Cash</span>
                        {method === 'cash' && <div className="w-3 h-3 rounded-full bg-emerald-500"></div>}
                    </button>
                    <button
                        onClick={() => setMethod('upi')}
                        className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${method === 'upi' ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-100 bg-white'}`}
                    >
                        <span className="text-sm font-bold text-slate-700">UPI</span>
                        {method === 'upi' && <div className="w-3 h-3 rounded-full bg-emerald-500"></div>}
                    </button>
                </div>
            </div>

            <div className="p-6">
                <button
                    onClick={onConfirm}
                    className="w-full h-12 bg-emerald-600 text-white rounded-xl font-bold text-sm tracking-wide hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
                >
                    Confirm Payment
                </button>
            </div>
        </div>
    );
}

/**
 * DriverRideCompleted
 * Step 9: Ride Completed
 */
export const DriverRideCompleted = ({ onGoOnline }: any) => {
    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6 animate-bounce">
                    <FaStar className="text-emerald-500 text-3xl" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ride Completed!</h2>
                <p className="text-sm text-slate-500">You earned ₹240</p>
            </div>

            <div className="p-6">
                <button
                    onClick={onGoOnline}
                    className="w-full h-12 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-xl font-bold text-sm tracking-wide transition-colors"
                >
                    Go Online
                </button>
            </div>
        </div>
    );
}
