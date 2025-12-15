import React, { useState, useEffect } from 'react';
import {
    MapPin, Search, Clock, ChevronLeft, Navigation,
    Car, CreditCard, Wallet, Banknote, Phone, MessageSquare,
    Shield, Star, X, Loader2, CircleDot, ChevronRight, Package, User, History
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';

// Flow Components
import { SearchingScreen } from './flow/SearchingScreen';
import { DriverFoundScreen } from './flow/DriverFoundScreen';
import { ArrivalScreen } from './flow/ArrivalScreen';
import { TripScreen } from './flow/TripScreen';
import { TripCompletedScreen } from './flow/TripCompletedScreen';
import { PaymentScreen } from './flow/PaymentScreen';
import { RatingScreen } from './flow/RatingScreen';
import { ChatModule } from './flow/ChatModule';
import { CallModule } from './flow/CallModule';

// ... (Types & Data remain the same) ...

// --- Types ---

export interface Location {
    name: string;
    address: string;
    lat: number;
    lng: number;
    type?: string;
}

export interface Driver {
    id: number;
    name: string;
    rating: number;
    trips: number;
    exp: string;
    price: number;
    eta: string;
    vehicleModel: string;
    vehicleNumber?: string;
    photo?: string;
    image?: string; // Standardize
}

interface BookingPanelProps {
    onLocationSelect: (pickup: Location, dropoff: Location) => void;
    onDriverSelect: (driver: Driver) => void;
    onConfirmBooking: () => void;
    onDriverConfirmed?: () => void;
    onRideStart?: () => void;
    currentLocation?: { lat: number; lng: number };
    onMenuClick?: () => void;
    tripStatus?: string;
    tripEta?: string | null;
    assignedDriver?: Driver | null;
    onCancelTrip?: () => void;
    onReset?: () => void;
    onClose?: () => void;
    initialRideType?: RideType;
    initialPickup?: Location | null;
    initialDropoff?: Location | null;
    onEndRide?: () => void;
}

type PanelState =
    | 'initial'
    | 'pickup_select'
    | 'dropoff_select'
    | 'ride_select'
    | 'fare_estimate'
    | 'payment_selection_pre' // Renamed from payment_select to avoid confusion
    | 'confirm'
    | 'searching'
    | 'searching_timeout'
    | 'driver_found'
    | 'assigned'
    | 'arriving' // Covers 'assigned' and 'arriving' visually in new flow if needed, but we keep distinct
    | 'arrived'
    | 'in_progress'
    | 'completed'
    | 'payment'
    | 'payment_failure'
    | 'rating';

export type RideType = 'normal' | 'hourly' | 'weekly' | 'monthly';

// --- Data ---

const HYDERABAD_LOCATIONS: Location[] = [
    { name: 'Rajiv Gandhi Int. Airport', address: 'Shamshabad', lat: 17.2403, lng: 78.4294, type: 'transport' },
    { name: 'Secunderabad Station', address: 'Secunderabad', lat: 17.4399, lng: 78.5011, type: 'transport' },
    { name: 'Hitech City', address: 'Madhapur', lat: 17.4435, lng: 78.3772, type: 'work' },
    { name: 'Gachibowli', address: 'Financial District', lat: 17.4401, lng: 78.3489, type: 'work' },
    { name: 'Banjara Hills', address: 'Road No. 12', lat: 17.4138, lng: 78.4398, type: 'city' },
    { name: 'Jubilee Hills', address: 'Road No. 36', lat: 17.4326, lng: 78.4071, type: 'city' },
    { name: 'Charminar', address: 'Old City', lat: 17.3616, lng: 78.4747, type: 'tourist' },
    { name: 'Inorbit Mall', address: 'Madhapur', lat: 17.4368, lng: 78.3609, type: 'mall' },
    { name: 'IKEA Hyderabad', address: 'Raidurg', lat: 17.4375, lng: 78.3725, type: 'shop' },
];

const DRIVER_TYPES = [
    { id: 'standard', name: 'Standard Driver', eta: '10 min', price: 99, icon: User, desc: 'Experienced drivers', image: '/rider-app-assets/standard-driver.png' },
    { id: 'premium', name: 'Premium Driver', eta: '15 min', price: 149, icon: User, desc: 'Top-rated, uniformed', image: '/rider-app-assets/premium-driver.png' },
];

// --- Components ---

export const BookingPanel: React.FC<BookingPanelProps> = ({
    onLocationSelect,
    onDriverSelect,
    onConfirmBooking,
    onDriverConfirmed,
    onRideStart,
    currentLocation,
    onMenuClick,
    tripStatus = 'idle',
    tripEta,
    assignedDriver,
    onCancelTrip,
    onReset,
    onClose,
    initialRideType,
    initialPickup,
    initialDropoff,
    onEndRide
}) => {
    // State
    const [panelState, setPanelState] = useState<PanelState>('initial');
    const [rideType, setRideType] = useState<RideType>(initialRideType || 'normal');
    const [pickup, setPickup] = useState<Location | null>(initialPickup || null);
    const [dropoff, setDropoff] = useState<Location | null>(initialDropoff || null);

    // Sync Props to State
    useEffect(() => {
        if (initialPickup) setPickup(initialPickup);
        if (initialDropoff) setDropoff(initialDropoff);
    }, [initialPickup, initialDropoff]);
    const [selectedDriverType, setSelectedDriverType] = useState(DRIVER_TYPES[0]);

    // Outstation State ... (Keep existing if needed, or clean up)
    const [duration, setDuration] = useState<number>(1);
    const [startDate, setStartDate] = useState<string>('');

    // Module State
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isCallOpen, setIsCallOpen] = useState(false);

    // Guest Booking State
    const [isGuestBooking, setIsGuestBooking] = useState(false);
    const [guestDetails, setGuestDetails] = useState({ name: '', phone: '' });
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Location[]>([]);

    // Sync external trip status with panel state
    useEffect(() => {
        if (tripStatus === 'idle') {
            // Only reset if we are not already in a flow (manual reset handles this usually)
        } else if (tripStatus && ['searching', 'driver_found', 'assigned', 'arriving', 'arrived', 'in_progress', 'completed'].includes(tripStatus)) {
            setPanelState(tripStatus as PanelState);
        }
    }, [tripStatus]);

    // Demo: Auto-start ride after arrival (Simulate driver input)
    useEffect(() => {
        if (panelState === 'arrived' && onRideStart) {
            const timer = setTimeout(() => {
                onRideStart();
            }, 8000); // 8s to view OTP
            return () => clearTimeout(timer);
        }
    }, [panelState, onRideStart]);

    // MapTiler Search Logic
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (searchQuery.length > 2) {
                const apiKey = process.env.NEXT_PUBLIC_MAPTILER_API_KEY;
                if (apiKey) {
                    try {
                        // Bbox for Hyderabad approx: 78.2, 17.2, 78.7, 17.6
                        const bbox = '78.2,17.2,78.7,17.6';
                        const res = await fetch(`https://api.maptiler.com/geocoding/${encodeURIComponent(searchQuery)}.json?key=${apiKey}&bbox=${bbox}&limit=5`);
                        const data = await res.json();

                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        const results: Location[] = data.features.map((f: any) => ({
                            name: f.text,
                            address: f.place_name,
                            lat: f.center[1],
                            lng: f.center[0],
                            type: 'api'
                        }));
                        setSuggestions(results);
                    } catch (err) {
                        console.error("MapTiler search failed, falling back to local", err);
                        // Fallback logic
                        const filtered = HYDERABAD_LOCATIONS.filter(loc =>
                            loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            loc.address.toLowerCase().includes(searchQuery.toLowerCase())
                        );
                        setSuggestions(filtered);
                    }
                } else {
                    // Local Fallback
                    const filtered = HYDERABAD_LOCATIONS.filter(loc =>
                        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        loc.address.toLowerCase().includes(searchQuery.toLowerCase())
                    );
                    setSuggestions(filtered.sort((a, b) => a.name.localeCompare(b.name)));
                }
            } else if (searchQuery.length === 0) {
                setSuggestions(HYDERABAD_LOCATIONS.slice(0, 5));
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Handlers
    const handleLocationSelect = (loc: Location, type: 'pickup' | 'dropoff') => {
        if (type === 'pickup') {
            setPickup(loc);
            setPanelState('initial');
        } else {
            setDropoff(loc);
            setPanelState('initial');
        }
        setSearchQuery('');
    };

    const handleUseCurrentLocation = () => {
        if (currentLocation) {
            const curr = {
                name: 'Current Location',
                address: 'Your current location',
                lat: currentLocation.lat,
                lng: currentLocation.lng,
                type: 'gps'
            };
            handleLocationSelect(curr, 'pickup');
        }
    };

    const handleDriverSelect = (driverType: typeof DRIVER_TYPES[0]) => {
        setSelectedDriverType(driverType);
        const mockDriver: Driver = {
            id: 1,
            name: 'Ramesh Kumar',
            rating: 4.8,
            trips: 1205,
            exp: '4 years',
            price: driverType.price,
            eta: driverType.eta,
            vehicleModel: `Driver • ${driverType.name}`,
            vehicleNumber: 'TS09 EA 1234'
        };
        onDriverSelect(mockDriver);
        setPanelState('fare_estimate');
    };



    const handleNext = () => {
        if (pickup && dropoff) {
            onLocationSelect(pickup, dropoff);
            setPanelState('ride_select');
        }
    };

    // --- Renderers ---

    const renderHeader = (title: string, onBack?: () => void) => (
        <div className="flex items-center gap-4 mb-6">
            {onBack && (
                <button
                    onClick={onBack}
                    className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 rounded-full"
                >
                    <ChevronLeft size={24} />
                </button>
            )}
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">{title}</h2>
        </div>
    );

    // 1. INITIAL BOOKING PANEL
    if (panelState === 'initial') {
        return (
            <div className="h-full w-full bg-slate-50 dark:bg-slate-950 overflow-y-auto font-sans transition-colors duration-300">
                <div className="max-w-5xl mx-auto px-4 pb-8 pt-10 sm:px-6 sm:pt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center gap-4 mb-6">
                        {!onClose && onMenuClick && (
                            <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                <Navigation size={24} />
                            </button>
                        )}
                        <h2 className="flex-1 text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Where to?</h2>
                        {onClose && (
                            <button
                                onClick={onClose}
                                className="p-2 -mr-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        )}
                    </div>

                    {/* Ride Type Tabs - Dashboard Style */}
                    <div className="flex p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-6 overflow-x-auto scrollbar-hide shadow-sm max-w-2xl rounded-xl">
                        {(['normal', 'hourly', 'weekly', 'monthly'] as RideType[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => setRideType(t)}
                                className={`
                                flex-1 py-2 px-4 text-sm font-bold transition-all capitalize whitespace-nowrap outline-none rounded-lg
                                ${rideType === t
                                        ? 'bg-[#2D4A53] dark:bg-blue-600 text-white shadow-md'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'}
                            `}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* Main Input Grid */}
                    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {/* Pickup */}
                        <div className="bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800 relative group hover:shadow-md dark:hover:border-slate-700 transition-all cursor-pointer rounded-xl" onClick={() => setPanelState('pickup_select')}>
                            <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 block">Pickup Location</label>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#F0F4F5] dark:bg-slate-800 flex items-center justify-center text-[#2D4A53] dark:text-blue-400 group-hover:scale-105 transition-transform rounded-full">
                                    <Navigation size={16} className="fill-current" />
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <h3 className={`text-base font-bold truncate ${pickup ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                                        {pickup?.name || 'Current Location'}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                        {pickup?.address || 'Tap to search pickup'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Dropoff */}
                        <div className="bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800 relative group hover:shadow-md dark:hover:border-slate-700 transition-all cursor-pointer rounded-xl" onClick={() => setPanelState('dropoff_select')}>
                            <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 block">Drop Location</label>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#F0F4F5] dark:bg-slate-800 flex items-center justify-center text-[#5AB4A7] dark:text-teal-400 group-hover:scale-105 transition-transform rounded-full">
                                    <MapPin size={16} className="fill-current" />
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <h3 className={`text-base font-bold truncate ${dropoff ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                                        {dropoff?.name || 'Enter Destination'}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                        {dropoff?.address || 'Tap to search destination'}
                                    </p>
                                </div>
                            </div>

                            {/* Action Buttons (Add Stop / Schedule) */}
                            <div className="absolute top-4 right-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
                                <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full" title="Add Stop">
                                    <CircleDot size={18} />
                                </button>
                                <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full" title="Schedule Ride">
                                    <Clock size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Specific Inputs for Hourly/Weekly */}
                    {['hourly', 'weekly', 'monthly'].includes(rideType) && (
                        <div className="bg-white p-6 shadow-sm border border-slate-200 mb-8 animate-in fade-in slide-in-from-top-4">
                            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Clock size={16} className="text-[#2D4A53]" />
                                Duration & Timing
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">
                                        {rideType === 'hourly' ? 'Number of Hours' : 'Duration'}
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={duration}
                                        onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                                        className="w-full p-4 bg-slate-50 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#2D4A53]/20"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Start Time</label>
                                    <input
                                        type="datetime-local"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        className="w-full p-4 bg-slate-50 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#2D4A53]/20"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Recent Locations Grid - Compact */}
                    {rideType === 'normal' && (
                        <div className="mb-6">
                            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                                <History size={14} className="text-slate-400 dark:text-slate-500" />
                                Recent Destinations
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                {HYDERABAD_LOCATIONS.slice(0, 6).map((loc, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleLocationSelect(loc, 'dropoff')}
                                        className="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-[#5AB4A7] dark:hover:border-teal-500 hover:shadow-sm transition-all text-left group rounded-xl"
                                    >
                                        <div className="w-8 h-8 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:bg-[#5AB4A7] dark:group-hover:bg-teal-600 group-hover:text-white transition-colors shrink-0 rounded-full">
                                            <MapPin size={16} />
                                        </div>
                                        <div className="overflow-hidden">
                                            <p className="font-bold text-slate-900 dark:text-white text-sm truncate">{loc.name}</p>
                                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{loc.address}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Footer Actions */}
                    <div className="mt-auto pt-6 border-t border-slate-200">
                        {/* Guest Booking Toggle - Compact Inline */}
                        <div className="flex items-center justify-between mb-4">
                            <label className="flex items-center gap-3 cursor-pointer select-none group">
                                <span className="text-sm font-bold text-slate-700 group-hover:text-slate-900">Book for someone else</span>
                                <div className={`relative w-10 h-5 rounded-full transition-colors ${isGuestBooking ? 'bg-[#2D4A53]' : 'bg-slate-200'}`}>
                                    <div className={`absolute top-1 left-1 w-3 h-3 rounded-full bg-white shadow-sm transition-transform ${isGuestBooking ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={isGuestBooking}
                                    onChange={(e) => setIsGuestBooking(e.target.checked)}
                                    className="hidden"
                                />
                            </label>
                        </div>

                        {/* Search Button */}
                        <ShineButton
                            text="Find Driver"
                            onClick={handleNext}
                            disabled={!pickup || !dropoff}
                            className={`w-full py-4 text-lg font-bold shadow-lg shadow-[#5AB4A7]/20 rounded-none ${!pickup || !dropoff ? 'opacity-50 cursor-not-allowed' : ''}`}
                        />
                    </div>
                </div>
            </div>
        );
    }

    // 2 & 3. PICKUP / DROPOFF SELECTION
    if (panelState === 'pickup_select' || panelState === 'dropoff_select') {
        const isPickup = panelState === 'pickup_select';
        return (
            <div className="h-full flex flex-col bg-white dark:bg-slate-950 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-16 animate-in slide-in-from-right-8 duration-300">
                {renderHeader(isPickup ? 'Pickup Location' : 'Drop Location', () => setPanelState('initial'))}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={20} />
                    <input
                        autoFocus
                        type="text"
                        placeholder={isPickup ? "Search pickup location" : "Search destination"}
                        className="w-full h-14 pl-12 pr-12 bg-slate-50 dark:bg-slate-900 text-base font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-[#2D4A53]/10 dark:focus:ring-blue-500/20 transition-all rounded-xl border-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 transition-all animate-in fade-in zoom-in duration-200"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>
                {isPickup && (
                    <button
                        onClick={handleUseCurrentLocation}
                        className="flex items-center gap-4 p-4 mb-4 bg-[#F0F4F5] dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-[#2D4A53] dark:text-blue-400 transition-all rounded-xl"
                    >
                        <Navigation size={20} className="fill-current" />
                        <span className="font-semibold">Use Current Location</span>
                    </button>
                )}
                <div className="flex-1 overflow-y-auto -mx-2 px-2 scrollbar-hide">
                    <div className="grid grid-cols-2 gap-2">
                        {suggestions.map((loc, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleLocationSelect(loc, isPickup ? 'pickup' : 'dropoff')}
                                className="flex flex-col gap-2 p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-slate-800 transition-all text-left shadow-sm rounded-xl"
                            >
                                <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 rounded-full shrink-0">
                                    <MapPin size={16} />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900 dark:text-white text-sm truncate w-full">{loc.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate w-full">{loc.address}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // 4. RIDE TYPE SELECTION
    if (panelState === 'ride_select') {
        return (
            <div className="h-full flex flex-col bg-white dark:bg-slate-950 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-16 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Choose a Ride', () => setPanelState('initial'))}
                <div className="flex-1 overflow-y-auto space-y-3 -mx-2 px-2 pb-4 scrollbar-hide">
                    {DRIVER_TYPES.map((driver) => (
                        <button
                            key={driver.id}
                            onClick={() => handleDriverSelect(driver)}
                            className={`
                                w-full flex items-center gap-4 p-4 border-2 transition-all text-left group rounded-xl
                                ${selectedDriverType.id === driver.id
                                    ? 'border-[#2D4A53] dark:border-blue-500 bg-[#F0F4F5] dark:bg-slate-800 shadow-sm'
                                    : 'border-transparent bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800'}
                            `}
                        >
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                                {/* @ts-ignore */}
                                {driver.image ? (
                                    // @ts-ignore
                                    <img src={driver.image} alt={driver.name} className="w-full h-full object-cover" />
                                ) : (
                                    <driver.icon size={24} className="text-slate-700 dark:text-slate-300" />
                                )}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">{driver.name}</h3>
                                    <span className="font-bold text-slate-900 dark:text-white text-lg">₹{driver.price}</span>
                                </div>
                                <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                                    <span>{driver.desc}</span>
                                    <span>{driver.eta} away</span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // 5. FARE ESTIMATE
    if (panelState === 'fare_estimate') {
        return (
            <div className="h-full flex flex-col bg-white dark:bg-slate-950 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-16 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Fare Estimate', () => setPanelState('ride_select'))}
                <div className="flex-1 space-y-6">
                    <div className="bg-slate-50 dark:bg-slate-900 p-5 space-y-4 rounded-xl">
                        <div className="flex items-start gap-3">
                            <div className="mt-1.5 w-2 h-2 bg-[#2D4A53] dark:bg-blue-500 rounded-full"></div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Pickup</p>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{pickup?.name || 'Current Location'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="mt-1.5 w-2 h-2 bg-[#5AB4A7] dark:bg-teal-400 rounded-full"></div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Dropoff</p>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{dropoff?.name}</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-3 px-1">
                        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                            <span>Base Fare</span>
                            <span>₹50.00</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                            <span>Distance Charges</span>
                            <span>₹{selectedDriverType.price - 70}</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                            <span>Taxes & Fees</span>
                            <span>₹20.00</span>
                        </div>
                        <div className="h-px bg-slate-100 dark:bg-slate-800 my-2"></div>
                        <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
                            <span>Total</span>
                            <span>₹{selectedDriverType.price}</span>
                        </div>
                    </div>
                </div>
                <div className="mt-auto pt-4">
                    <ShineButton
                        text="Continue"
                        onClick={() => setPanelState('confirm')}
                        className="w-full rounded-xl"
                    />
                </div>
            </div>
        );
    }



    // 7. CONFIRM BOOKING
    if (panelState === 'confirm') {
        return (
            <div className="h-full flex flex-col bg-white dark:bg-slate-950 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-16 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Confirm Booking', () => setPanelState('fare_estimate'))}
                <div className="flex-1 space-y-6">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">Vehicle</p>
                                <p className="font-bold text-slate-900 dark:text-white">{selectedDriverType.name}</p>
                            </div>
                            <selectedDriverType.icon size={32} className="text-slate-700 dark:text-slate-300" />
                        </div>
                        <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">Payment</p>
                                <p className="font-bold text-slate-900 dark:text-white">Pay after ride</p>
                            </div>
                            <div className="font-bold text-xl text-slate-900 dark:text-white">₹{selectedDriverType.price}</div>
                        </div>

                        {isGuestBooking && guestDetails.name && (
                            <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">Passenger</p>
                                    <p className="font-bold text-slate-900 dark:text-white">{guestDetails.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{guestDetails.phone}</p>
                                </div>
                                <User size={32} className="text-slate-700 dark:text-slate-300" />
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-auto pt-4">
                    <ShineButton
                        text="Confirm Ride"
                        onClick={onConfirmBooking}
                        bgColor="bg-[#5AB4A7] dark:bg-teal-600"
                        className="w-full shadow-emerald-900/10 rounded-xl"
                    />
                </div>
            </div>
        );
    }

    // 8. SEARCHING FOR DRIVER (and Timeout)
    if (panelState === 'searching' || panelState === 'searching_timeout') {
        return (
            <SearchingScreen
                isTimeout={panelState === 'searching_timeout'}
                onCancel={onCancelTrip || (() => { setPanelState('initial'); })}
                onRetry={() => { setPanelState('searching'); onConfirmBooking(); }}
            />
        );
    }

    // FALLBACK DRIVER DATA (Helper)
    const driverToShow = assignedDriver || {
        id: 99,
        name: 'Ramesh Kumar',
        rating: 4.8,
        trips: 1402,
        exp: '5 years',
        price: selectedDriverType.price,
        eta: tripEta || '3 min',
        vehicleModel: selectedDriverType.name,
        vehicleNumber: 'TS09 EA 5543',
        image: selectedDriverType.image
    };

    // 9. DRIVER FOUND (Waiting for Confirmation)
    if (panelState === 'driver_found') {
        return (
            <>
                <DriverFoundScreen
                    driver={driverToShow}
                    eta={tripEta || '3 min'}
                    onConfirm={onDriverConfirmed || (() => { })}
                    onChangeDriver={onCancelTrip || (() => { })}
                />
                <ChatModule isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} driver={driverToShow} />
                <CallModule isOpen={isCallOpen} onClose={() => setIsCallOpen(false)} driver={driverToShow} />
            </>
        );
    }

    // 10. DRIVER ARRIVING / ARRIVED (OTP)
    if (panelState === 'arriving' || panelState === 'arrived' || panelState === 'assigned') {
        return (
            <>
                <ArrivalScreen
                    status={panelState === 'arrived' ? 'arrived' : 'arriving'}
                    driver={driverToShow}
                    eta={tripEta || '3 min'}
                    otp="4592" // Static OTP for demo
                    onCancel={onCancelTrip || (() => { })}
                    onCall={() => setIsCallOpen(true)}
                    onChat={() => setIsChatOpen(true)}
                />
                <ChatModule isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} driver={driverToShow} />
                <CallModule isOpen={isCallOpen} onClose={() => setIsCallOpen(false)} driver={driverToShow} />
            </>
        );
    }

    // 11. TRIP IN PROGRESS
    if (panelState === 'in_progress') {
        return (
            <>
                <TripScreen
                    driver={driverToShow}
                    pickup={pickup!}
                    dropoff={dropoff!}
                    eta={tripEta || '12:45 PM'}
                    onEndSession={onEndRide || (() => { })}
                />
                {/* Chat/Call not typically needed in-ride but can be added if requested */}
            </>
        );
    }

    // 12. COMPLETED (Summary)
    if (panelState === 'completed') {
        return (
            <TripCompletedScreen
                driver={driverToShow}
                price={selectedDriverType.price}
                onProceedToPay={() => setPanelState('payment')}
            />
        );
    }

    // 13. PAYMENT (and Failure)
    if (panelState === 'payment' || panelState === 'payment_failure') {
        return (
            <PaymentScreen
                amount={selectedDriverType.price}
                isFailed={panelState === 'payment_failure'}
                onPay={() => {
                    // Sim success or fail
                    // For demo, we just go to success rating
                    setPanelState('rating');
                }}
                onRetry={() => setPanelState('payment')}
            />
        );
    }

    // 14. RATING
    if (panelState === 'rating') {
        return (
            <RatingScreen
                driver={driverToShow}
                onSubmit={(rating) => {
                    console.log('Rated:', rating);
                    if (onReset) onReset();
                    setPanelState('initial');
                }}
            />
        );
    }

    return null;
};

export default BookingPanel;
