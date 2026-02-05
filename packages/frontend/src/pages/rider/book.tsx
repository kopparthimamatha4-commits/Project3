<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import {
    ArrowLeft, Search, Star, CreditCard, ChevronRight, Car, Bike, Phone
} from 'lucide-react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';

// --- Types ---
type WorkflowStep = 'location-select' | 'vehicle-select' | 'searching' | 'driver-found' | 'trip-active' | 'payment' | 'rating';

interface Location {
    id: string;
    name: string;
    address: string;
    coords: { lat: number; lng: number };
}

interface Vehicle {
    id: string;
    name: string;
    image: React.ReactNode;
    capacity: number;
    price: number;
    eta: number;
    desc: string;
}

// --- Main Component ---
export default function RiderBookPage() {
    const router = useRouter();

    // Workflow State
    const [step, setStep] = useState<WorkflowStep>('location-select');

    // Booking Data
    const [pickup, setPickup] = useState<Location | null>({
        id: 'myloc', name: 'Current Location', address: 'Hitech City, Hyderabad', coords: { lat: 17, lng: 78 }
    });
    const [dropoff, setDropoff] = useState<Location | null>(null);
    const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
    const [rating, setRating] = useState(0);

    // Mock Data
    const [availableVehicles, setAvailableVehicles] = useState<Vehicle[]>([]);
    const [driverDetails, setDriverDetails] = useState<any>(null);

    // Helper: Parse Query Params for initial state
    useEffect(() => {
        if (!router.isReady) return;

        const destQuery = router.query.destination as string;
        if (destQuery && !dropoff) {
            setDropoff({
                id: 'q-dest',
                name: destQuery,
                address: destQuery,
                coords: { lat: 17.44, lng: 78.34 }
            });
            setStep('vehicle-select');
            loadMockVehicles();
        }
    }, [router.isReady, router.query]);

    const loadMockVehicles = () => {
        const mockVehicles: Vehicle[] = [
            { id: 'v1', name: 'Mini', image: <Car size={24} />, capacity: 4, price: 150, eta: 4, desc: 'Comfy, economical cars' },
            { id: 'v2', name: 'Sedan', image: <Car size={24} />, capacity: 4, price: 220, eta: 6, desc: 'Spacious sedans' },
            { id: 'v3', name: 'Bike', image: <Bike size={24} />, capacity: 1, price: 60, eta: 2, desc: 'Beat the traffic' },
        ];
        setAvailableVehicles(mockVehicles);
    }

    // Handlers
    const handleDropoffSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock selection
        if (!dropoff) {
            setDropoff({
                id: 'mdest', name: 'Inorbit Mall', address: 'Madhapur', coords: { lat: 17.43, lng: 78.38 }
            });
        }
        setStep('vehicle-select');
        loadMockVehicles();
    };

    const handleRequestRide = async () => {
        if (!selectedVehicle) return;
        setStep('searching');

        // Optimize flow for demo responsiveness
        setTimeout(() => {
            setDriverDetails({
                name: 'Rajesh Kumar',
                vehicle: 'Maruti Swift',
                plate: 'TS09 CD 5678',
                rating: 4.8,
            });
            setStep('driver-found');
        }, 2500);
    };

    const handleBack = () => {
        if (step === 'location-select') router.push('/rider/dashboard');
        else if (step === 'vehicle-select') {
            setStep('location-select');
            setDropoff(null);
        }
        else if (step === 'searching') setStep('vehicle-select');
        else {
            setStep('location-select');
            router.push('/rider/dashboard');
        }
    };

    // Calculate Sheet Height based on step
    const getSheetHeight = () => {
        if (step === 'location-select') return 'h-[60%] md:h-auto md:max-h-[80vh]';
        if (step === 'vehicle-select') return 'h-[70%] md:h-auto md:max-h-[80vh]';
        if (step === 'searching') return 'h-[40%] md:h-auto';
        if (step === 'driver-found') return 'h-[50%] md:h-auto';
        if (step === 'trip-active') return 'h-[40%] md:h-auto';
        if (step === 'payment') return 'h-[50%] md:h-auto';
        if (step === 'rating') return 'h-[55%] md:h-auto';
        return 'h-auto';
    };

    // Static Map Visuals (Simulated)
    const renderStaticMap = () => (
        <div className="absolute inset-0 z-0 bg-slate-50 dark:bg-slate-950 overflow-hidden pointer-events-none">
            {/* Simple Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}
            />

            {/* Roads */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
                <path d="M -100 200 Q 150 400 300 350 T 600 400 T 1200 300" fill="none" stroke="#e2e8f0" strokeWidth="20" className="dark:stroke-slate-800" />
                <path d="M 200 -50 Q 300 300 400 600" fill="none" stroke="#e2e8f0" strokeWidth="20" className="dark:stroke-slate-800" />

                {/* Connection Line (Route) - Visible when destination set */}
                {dropoff && (
                    <path d="M 150 400 L 600 300"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="4"
                        strokeDasharray="8 4"
                        className="animate-[dash_1s_linear_infinite]"
                    />
                )}
            </svg>

            {/* Pins */}
            <div className="absolute top-[40%] left-[20%]">
                <div className="w-4 h-4 bg-green-500 rounded-full ring-4 ring-white/50 animate-pulse shadow-lg" />
            </div>
            {dropoff && (
                <div className="absolute top-[30%] left-[60%]">
                    <div className="w-4 h-4 bg-red-500 rounded-full ring-4 ring-white/50 shadow-lg" />
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs font-bold whitespace-nowrap">
                        {dropoff.name}
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <>
            <Head>
                <title>Book a Ride | D-Drive</title>
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
            </Head>

            <div className="relative h-full w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                {/* --- Map Layer --- */}
                {renderStaticMap()}

                {/* --- Floating Back Button --- */}
                <div className="absolute top-4 left-4 z-20">
                    <button
                        onClick={handleBack}
                        className="w-10 h-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-slate-700 dark:text-white border border-slate-200 dark:border-slate-800"
                    >
                        <ArrowLeft size={20} />
                    </button>
                </div>

                {/* --- Bottom Sheet --- */}
                <div
                    className={`
                        absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-5px_30px_rgba(0,0,0,0.15)] z-30
                        transition-all duration-500 ease-in-out flex flex-col
                        ${getSheetHeight()}
                        md:w-[450px] md:left-4 md:bottom-4 md:rounded-3xl
                    `}
                >
                    {/* Drag Handle */}
                    <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mt-3 mb-1 shrink-0" />

                    {/* Content Scrollable Area */}
                    <div className="flex-1 overflow-y-auto overflow-x-hidden p-5 pt-2">

                        {/* STEP 1: Location Selection */}
                        {step === 'location-select' && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h2 className="text-xl font-bold text-center mb-4">Where to?</h2>
                                <form onSubmit={handleDropoffSubmit} className="space-y-3">
                                    <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                                        <div className="flex-1 text-sm text-slate-700 dark:text-slate-300">
                                            Current Location
                                        </div>
                                    </div>

                                    <div className="relative group">
                                        <div className="absolute left-4 top-3.5 w-2 h-2 rounded-sm bg-red-500 shrink-0 z-10" />
                                        <input
                                            type="text"
                                            placeholder="Enter destination (e.g. Inorbit Mall)"
                                            className="w-full pl-10 pr-10 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 font-semibold outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                                            value={dropoff?.name || ''}
                                            onChange={(e) => setDropoff({ ...dropoff!, name: e.target.value, id: 'temp' })}
                                        />
                                        <button type="submit" className="absolute right-2 top-2 p-1 bg-black text-white rounded-lg">
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                </form>

                                <div className="pt-4">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase mb-3">Saved Places</h3>
                                    <div className="space-y-2">
                                        {['Home', 'Work', 'Gym'].map(p => (
                                            <button key={p} onClick={() => { setDropoff({ id: p, name: p, address: 'Hyderabad', coords: { lat: 0, lng: 0 } }); setStep('vehicle-select'); loadMockVehicles(); }} className="flex items-center gap-3 w-full p-3 hover:bg-slate-50 rounded-xl transition-colors">
                                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center"><Star size={14} /></div>
                                                <span className="text-sm font-semibold">{p}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Vehicle Selection */}
                        {step === 'vehicle-select' && (
                            <div className="space-y-4 animate-in slide-in-from-right duration-300">
                                <h2 className="text-lg font-bold">Choose a ride</h2>
                                <div className="space-y-3 pb-20">
                                    {availableVehicles.map((v) => (
                                        <button
                                            key={v.id}
                                            onClick={() => setSelectedVehicle(v)}
                                            className={`
                                                w-full p-3 rounded-2xl border transition-all flex items-center gap-4 text-left relative overflow-hidden
                                                ${selectedVehicle?.id === v.id
                                                    ? 'border-black dark:border-white bg-slate-50 dark:bg-slate-800'
                                                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800'}
                                            `}
                                        >
                                            <div className="w-16 h-12 flex items-center justify-center bg-slate-100 rounded-lg text-slate-900">
                                                {v.image}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <span className="font-bold text-slate-900 dark:text-white">{v.name}</span>
                                                    <span className="font-bold text-slate-900 dark:text-white">₹{v.price}</span>
                                                </div>
                                                <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                                                    <span>{v.eta} min away • {v.capacity} seats</span>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Searching */}
                        {step === 'searching' && (
                            <div className="flex flex-col items-center py-10 animate-in zoom-in duration-500">
                                <div className="relative w-20 h-20 mb-6">
                                    <div className="absolute inset-0 border-4 border-black/10 rounded-full animate-ping"></div>
                                    <div className="relative w-full h-full bg-black text-white rounded-full flex items-center justify-center">
                                        <Search size={24} className="animate-pulse" />
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg">Finding your ride...</h3>
                                <p className="text-slate-500 text-sm mt-1">Connecting with nearby drivers</p>
                            </div>
                        )}

                        {/* STEP 4: Driver Found */}
                        {step === 'driver-found' && driverDetails && (
                            <div className="animate-in slide-in-from-bottom duration-500 space-y-5">
                                <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between">
                                    <div>
                                        <div className="text-xs opacity-70 uppercase font-bold">Arriving in</div>
                                        <div className="text-2xl font-bold">2 mins</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs opacity-70 uppercase font-bold">OTP</div>
                                        <div className="text-2xl font-mono font-bold">4912</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
                                    <div>
                                        <h3 className="font-bold text-lg">{driverDetails.name}</h3>
                                        <p className="text-sm text-slate-500">{driverDetails.vehicle} • {driverDetails.plate}</p>
                                        <div className="flex items-center gap-1 text-sm font-bold mt-1">
                                            <Star size={12} className="fill-black" /> {driverDetails.rating}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button className="flex-1 py-3 bg-slate-100 rounded-xl font-bold text-sm">Cancel</button>
                                    <button className="flex-1 py-3 bg-slate-100 rounded-xl font-bold text-sm">Call</button>
                                    <button onClick={() => setStep('trip-active')} className="flex-[2] py-3 bg-black text-white rounded-xl font-bold text-sm">Start Trip</button>
                                </div>
                            </div>
                        )}

                        {/* STEP 5: Trip Active */}
                        {step === 'trip-active' && (
                            <div className="py-6 text-center space-y-6">
                                <h3 className="text-xl font-bold text-green-600">Heading to Destination</h3>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-1/2 animate-[pulse_2s_infinite]"></div>
                                </div>
                                <button onClick={() => setStep('payment')} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold">End Trip (Demo)</button>
                            </div>
                        )}

                        {/* STEP 6: Payment */}
                        {step === 'payment' && (
                            <div className="py-6 text-center space-y-4">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <CreditCard size={32} />
                                </div>
                                <h3 className="text-2xl font-bold">₹{selectedVehicle?.price}</h3>
                                <p className="text-slate-500">Payment via Cash</p>
                                <button onClick={() => setStep('rating')} className="w-full py-4 bg-black text-white rounded-xl font-bold mt-4">Pay & Rate</button>
                            </div>
                        )}

                        {/* STEP 7: Rating */}
                        {step === 'rating' && (
                            <div className="py-6 text-center space-y-6">
                                <h3 className="text-xl font-bold">How was your ride?</h3>
                                <div className="flex justify-center gap-2">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <Star key={i} size={36} className={i <= rating ? "fill-yellow-400 text-yellow-400" : "text-slate-200"} onClick={() => setRating(i)} />
                                    ))}
                                </div>
                                <button onClick={() => { router.push('/rider/dashboard') }} className="w-full py-4 bg-black text-white rounded-xl font-bold">Submit</button>
                            </div>
                        )}

                    </div>

                    {/* Fixed Action Button for Vehicle Select (Bottom Sticky inside sheet) */}
                    {step === 'vehicle-select' && (
                        <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky bottom-0 z-20">
                            <button
                                onClick={handleRequestRide}
                                disabled={!selectedVehicle}
                                className="w-full py-3.5 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl text-lg disabled:opacity-50 transition-all"
                            >
                                Confirm Ride
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

RiderBookPage.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout disableScroll={true} showBottomNav={false} showHeader={false}>{page}</RiderLayout>;
};
=======
import React from 'react';

export default function BookRide() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Book a Ride</h1>
        </div>
    );
}
>>>>>>> origin/feature/all-ui-updates
