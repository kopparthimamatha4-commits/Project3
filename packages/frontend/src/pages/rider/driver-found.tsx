import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { io } from 'socket.io-client';
import dynamic from 'next/dynamic';
const InteractiveMap = dynamic(() => import('@/components/map/InteractiveMap'), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-slate-100 dark:bg-slate-900 animate-pulse flex items-center justify-center">
        <span className="text-slate-400 text-sm font-medium">Loading Map...</span>
    </div>
});
import { Phone, MessageSquare, Star, ShieldCheck, X } from 'lucide-react';
import { RatingModal } from '@/components/rider/booking/RatingModal';
import { api } from '@/services/api';


export default function DriverFound() {
    const router = useRouter();
    const { user } = useAuth();
    const [socket, setSocket] = useState<any>(null);
    const [driver, setDriver] = useState<any>(null);
    const [trip, setTrip] = useState<any>(null);

    // Rating State
    const [rating, setRating] = useState(0);
    const [selectedTip, setSelectedTip] = useState(0);

    // Status can be: 'driver_accepted', 'driver_arrived', 'ride_in_progress', 'completed'
    const [status, setStatus] = useState('driver_accepted');

    useEffect(() => {
        if (!user) return;

        const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://127.0.0.1:4001');
        setSocket(newSocket);

        // Recover trip state if possible (or wait for updates)
        // ideally we fetch current trip from API here

        // Listen for Trip Updates
        newSocket.on('trip-status', (data: any) => {
            console.log('[Rider] Trip Status Update:', data);
            if (data.status) setStatus(data.status.toLowerCase());
        });

        newSocket.on('DRIVER_ARRIVED', (data: any) => {
            console.log('[Rider] Driver Arrived');
            setStatus('driver_arrived');
        });

        newSocket.on('RIDE_STARTED', (data: any) => {
            console.log('[Rider] Ride Started');
            setStatus('ride_in_progress');
            // Update trip data with start info if needed
            if (data) setTrip((prev: any) => ({ ...prev, ...data }));
        });

        newSocket.on('RIDE_ARRIVED', (data: any) => {
            console.log('[Rider] Arrived at Destination');
            setStatus('arrived_destination');
        });

        newSocket.on('PAYMENT_REQUESTED', (data: any) => {
            console.log('[Rider] Payment Requested');
            setStatus('payment');
        });

        newSocket.on('RIDE_COMPLETED', (data: any) => {
            console.log('[Rider] Ride Completed');
            setStatus('completed');
        });

        newSocket.on('DRIVER_LOCATION_UPDATE', (loc: any) => {
            // Update driver marker on map (Functional update to avoid dependency)
            setDriver((prev: any) => prev ? ({ ...prev, location: loc }) : prev);
        });


        // If we navigated here from finding-driver, we might have passed data/ID
        // For now, let's assume we fetch the active trip or listen to the room we joined
        // Re-join logic if page refresh:
        if (user.currentRideId) {
            newSocket.emit('join-trip', user.currentRideId);
        }

        return () => {
            newSocket.disconnect();
        };
    }, [user]); // Removed driver dependency to avoid reconnect loops

    // Mock Driver Data (replace with real data from location/trip context)
    // In Phase 2, we receive this data from the 'ride-accepted' event or API
    // API Fetch of Active Trip
    useEffect(() => {
        if (!user) return;
        const fetchActiveTrip = async () => {
            try {
                // Fetch user state to get current ride
                const res = await api.get(`/trips/state/${user.id}`);
                console.log('[Rider] Initial State:', res);
                if (res && res.ride) {
                    setTrip(res.ride);

                    // Extract driver data with location fallback priority
                    let driverData = res.ride.driverInfo || res.ride.driver || {};
                    const driverUser = res.ride.driver;

                    // 1. Try to get real-time location from User object (populated)
                    if (driverUser && driverUser.currentLocation && driverUser.currentLocation.coordinates) {
                        const coords = driverUser.currentLocation.coordinates;
                        driverData = { ...driverData, location: { lat: coords[1], lng: coords[0] } };
                    }
                    // 2. Try embedded location in driverData (currentLocation)
                    else if (driverData.currentLocation && driverData.currentLocation.coordinates) {
                        const coords = driverData.currentLocation.coordinates;
                        driverData = { ...driverData, location: { lat: coords[1], lng: coords[0] } };
                    }
                    // 3. Last Resort: Default Mock Location (Prevent Map Crash)
                    if (!driverData.location) {
                        driverData.location = { lat: 17.4400, lng: 78.3800 };
                    }

                    setDriver(driverData);
                    if (res.status) setStatus(res.status.toLowerCase());
                }
            } catch (err) {
                console.error("Failed to fetch active trip", err);
            }
        };
        fetchActiveTrip();
    }, [user]);

    // Map Status Conversion for InteractiveMap
    const getMapStatus = (s: string) => {
        switch (s) {
            case 'driver_accepted': return 'driver_accepted';
            case 'driver_arrived': return 'driver_arrived';
            case 'ride_in_progress':
            case 'in_progress': return 'ride_in_progress';
            case 'arrived_destination': return 'arrived_dest';
            case 'payment': return 'payment_pending';
            case 'completed': return 'completed';
            default: return 'driver_accepted';
        }
    };

    return (
        <RiderLayout>
            <div className="h-full relative bg-slate-50 dark:bg-slate-950 flex flex-col">
                {/* Map Background */}
                <div className="flex-1 relative z-0">
                    <InteractiveMap
                        center={[17.4435, 78.3772]} // Should be dynamic
                        zoom={15}
                        pickup={trip?.pickup}
                        dropoff={trip?.dropoff}
                        driverLocation={driver?.location || { lat: 17.4400, lng: 78.3800 }} // Real driver location
                        routeStatus={getMapStatus(status) as any}
                        theme="rider"
                    />
                </div>

                {/* Driver Info Card */}
                <div className="bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] p-6 z-10 animate-slide-up">
                    {/* Status Pill */}
                    <div className="flex justify-center mb-6">
                        <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide flex items-center gap-2 shadow-sm border border-blue-100 dark:border-blue-800">
                            <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                            {status === 'driver_accepted' ? 'DRIVER IS ON THE WAY' :
                                status === 'driver_arrived' ? 'DRIVER HAS ARRIVED' :
                                    (status === 'ride_in_progress' || status === 'in_progress') ? 'RIDE IN PROGRESS' :
                                        (status === 'arrived_destination' || status === 'arrived') ? 'ARRIVED AT DESTINATION' :
                                            (status === 'payment') ? 'PAYMENT PENDING' : 'RIDE COMPLETED'}
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 p-1 ring-2 ring-slate-100 dark:ring-slate-700">
                                    <img
                                        src={driver?.image || "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh"}
                                        className="w-full h-full rounded-full object-cover"
                                        alt="Driver"
                                    />
                                </div>
                                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-[10px] font-bold px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center gap-0.5 shadow-sm">
                                    <span>{driver?.rating || '4.9'}</span>
                                    <Star size={8} fill="currentColor" className="text-yellow-400" />
                                </div>
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{driver?.name || 'Rajesh Kumar'}</h2>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700">{driver?.vehicleModel || 'Swift Dzire'}</span>
                                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono tracking-tight">{driver?.vehicleNumber || 'TS09 AB 1234'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-right">
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">4</p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Mins Away</p>
                        </div>
                    </div>

                    {/* OTP Section: Hide if ride started */}
                    {(status !== 'ride_in_progress' && status !== 'in_progress' && status !== 'completed') && (
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-6 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm">
                                    <span className="text-lg font-bold text-slate-900 dark:text-white tracking-widest">{trip?.otp || '4521'}</span>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900 dark:text-white">Start Ride OTP</p>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Share with driver upon entry</p>
                                </div>
                            </div>
                            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
                            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                <ShieldCheck size={16} />
                                <span className="text-xs font-bold">Verified Driver</span>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="grid grid-cols-4 gap-3">
                        <button className="col-span-1 flex flex-col items-center justify-center gap-1 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 p-3 rounded-xl transition-colors group">
                            <Phone size={20} className="text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                            <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400">Call</span>
                        </button>
                        <button className="col-span-1 flex flex-col items-center justify-center gap-1 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 p-3 rounded-xl transition-colors group">
                            <MessageSquare size={20} className="text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                            <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400">Chat</span>
                        </button>
                        <button className="col-span-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800">
                            <X size={18} />
                            Cancel Ride
                        </button>
                    </div>
                </div>
            </div>

            <RatingModal
                isOpen={status === 'completed'}
                setRating={setRating}
                rating={rating}
                setSelectedTip={setSelectedTip}
                selectedTip={selectedTip}
                driverName={driver?.name}
                onClose={() => router.push('/rider/dashboard')}
            />
        </RiderLayout >
    );
}
