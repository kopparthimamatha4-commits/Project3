import React, { useState, useEffect, useRef } from 'react';
import {
    MapPin, Search, Clock, ChevronLeft, Navigation,
    Car, CreditCard, Wallet, Banknote, Phone, MessageSquare,
    Shield, Star, X, Loader2, CircleDot, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';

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
}

interface BookingPanelProps {
    onLocationSelect: (pickup: Location, dropoff: Location) => void;
    onDriverSelect: (driver: Driver) => void;
    onConfirmBooking: () => void;
    currentLocation?: { lat: number; lng: number };
    onMenuClick?: () => void;
    tripStatus?: 'idle' | 'searching' | 'assigned' | 'arriving' | 'in_progress' | 'completed';
    tripEta?: string | null;
    assignedDriver?: Driver | null;
    onCancelTrip?: () => void;
    onReset?: () => void;
}

type PanelState =
    | 'initial'
    | 'pickup_select'
    | 'dropoff_select'
    | 'ride_select'
    | 'fare_estimate'
    | 'payment_select'
    | 'confirm'
    | 'searching'
    | 'assigned'
    | 'arriving'
    | 'in_progress'
    | 'completed';

type RideType = 'city' | 'outstation' | 'rentals';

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

const VEHICLE_TYPES = [
    { id: 'mini', name: 'Mini', eta: '3 min', price: 180, icon: Car, desc: 'Comfy hatchbacks' },
    { id: 'sedan', name: 'Sedan', eta: '5 min', price: 220, icon: Car, desc: 'Spacious sedans' },
    { id: 'suv', name: 'SUV', eta: '8 min', price: 350, icon: Car, desc: '6-seater SUVs' },
    { id: 'bike', name: 'Bike', eta: '2 min', price: 80, icon: Car, desc: 'Fastest ride' },
    { id: 'auto', name: 'Auto', eta: '4 min', price: 100, icon: Car, desc: 'Doorstep auto' },
];

// --- Components ---

export const BookingPanel: React.FC<BookingPanelProps> = ({
    onLocationSelect,
    onDriverSelect,
    onConfirmBooking,
    currentLocation,
    onMenuClick,
    tripStatus = 'idle',
    tripEta,
    assignedDriver,
    onCancelTrip,
    onReset
}) => {
    // State
    const [panelState, setPanelState] = useState<PanelState>('initial');
    const [rideType, setRideType] = useState<RideType>('city');
    const [pickup, setPickup] = useState<Location | null>(null);
    const [dropoff, setDropoff] = useState<Location | null>(null);
    const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_TYPES[0]);
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'upi' | 'card'>('cash');

    // Outstation State
    const [outstationDays, setOutstationDays] = useState('');
    const [outstationStops, setOutstationStops] = useState('');
    const [touristPlaces, setTouristPlaces] = useState<string[]>([]);
    const [placeInput, setPlaceInput] = useState('');

    // Search State
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Location[]>([]);

    // Sync external trip status with panel state
    useEffect(() => {
        if (tripStatus === 'idle') {
            // Only reset if we are not already in a flow
            if (['searching', 'assigned', 'arriving', 'in_progress', 'completed'].includes(panelState)) {
                setPanelState('initial');
            }
        } else {
            setPanelState(tripStatus as PanelState);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tripStatus]);

    // Filter Suggestions
    useEffect(() => {
        if (searchQuery.length > 0) {
            const filtered = HYDERABAD_LOCATIONS.filter(loc =>
                loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                loc.address.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setSuggestions(filtered.sort((a, b) => a.name.localeCompare(b.name)));
        } else {
            setSuggestions(HYDERABAD_LOCATIONS.slice(0, 5)); // Recent/Default
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchQuery]);

    // Handlers
    const handleLocationSelect = (loc: Location, type: 'pickup' | 'dropoff') => {
        if (type === 'pickup') {
            setPickup(loc);
            setPanelState('initial');
        } else {
            setDropoff(loc);
            // Don't auto-advance for outstation, let them click Next
            if (rideType === 'city') {
                if (pickup || (type === 'dropoff' && pickup)) {
                    // We'll still let them review on the initial screen before clicking Next
                    // Or we can auto-advance if that's the preferred flow for City.
                    // The user requested a "Next" button, so let's stick to the initial screen
                    // and let the Next button trigger the transition.
                    setPanelState('initial');
                } else {
                    setPanelState('initial');
                }
            } else {
                setPanelState('initial');
            }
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

    const handleVehicleSelect = (vehicle: typeof VEHICLE_TYPES[0]) => {
        setSelectedVehicle(vehicle);
        // Create a mock driver for this selection
        const mockDriver: Driver = {
            id: 1,
            name: 'Ramesh Kumar',
            rating: 4.8,
            trips: 1205,
            exp: '4 years',
            price: vehicle.price,
            eta: vehicle.eta,
            vehicleModel: `${vehicle.name} • KA01AB1234`,
            vehicleNumber: 'TS09 EA 1234'
        };
        onDriverSelect(mockDriver);
        setPanelState('fare_estimate');
    };

    const handleAddPlace = () => {
        if (placeInput.trim()) {
            setTouristPlaces([...touristPlaces, placeInput.trim()]);
            setPlaceInput('');
        }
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
                    className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors text-slate-700"
                >
                    <ChevronLeft size={24} />
                </button>
            )}
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">{title}</h2>
        </div>
    );

    // 1. INITIAL BOOKING PANEL
    if (panelState === 'initial') {
        return (
            <div className="h-full flex flex-col p-6 animate-in fade-in slide-in-from-left-4 duration-300">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-slate-900">Book a Driver</h2>
                    {onMenuClick && (
                        <button onClick={onMenuClick} className="lg:hidden p-2 text-slate-600">
                            <Navigation size={24} />
                        </button>
                    )}
                </div>

                <div className="flex p-1 bg-slate-100 rounded-2xl mb-6">
                    {(['city', 'outstation'] as RideType[]).map((t) => (
                        <button
                            key={t}
                            onClick={() => setRideType(t)}
                            className={`
                                flex-1 py-2.5 text-sm font-medium rounded-xl transition-all capitalize
                                ${rideType === t
                                    ? 'bg-white text-[#1A3A86] shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700'}
                            `}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div className="relative flex flex-col gap-3 mb-6">
                    {/* Connecting Line */}
                    <div className="absolute left-[2rem] top-10 bottom-10 w-0.5 bg-slate-200 pointer-events-none z-0"></div>

                    {/* Pickup Input */}
                    <button
                        onClick={() => setPanelState('pickup_select')}
                        className="relative z-10 flex items-center gap-4 p-3 bg-white hover:bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all group text-left shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#1A3A86] group-hover:bg-blue-100 transition-colors shrink-0">
                            <CircleDot size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Pickup</p>
                            <p className={`text-sm font-bold ${pickup ? 'text-slate-900' : 'text-slate-500'}`}>
                                {pickup?.name || 'Current Location'}
                            </p>
                        </div>
                    </button>

                    {/* Dropoff Input */}
                    <button
                        onClick={() => setPanelState('dropoff_select')}
                        className="relative z-10 flex items-center gap-4 p-3 bg-white hover:bg-slate-50 rounded-2xl border border-slate-100 hover:border-teal-200 transition-all group text-left shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-[#20B59A] group-hover:bg-teal-100 transition-colors shrink-0">
                            <MapPin size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Dropoff</p>
                            <p className={`text-sm font-bold ${dropoff ? 'text-slate-900' : 'text-slate-500'}`}>
                                {dropoff?.name || 'Search destination'}
                            </p>
                        </div>
                    </button>
                </div>

                {rideType === 'outstation' && (
                    <div className="space-y-4 mb-6 animate-in slide-in-from-top-2">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase">Days</label>
                                <input
                                    type="number"
                                    value={outstationDays}
                                    onChange={(e) => setOutstationDays(e.target.value)}
                                    placeholder="e.g. 2"
                                    className="w-full p-3 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase">Stops</label>
                                <input
                                    type="number"
                                    value={outstationStops}
                                    onChange={(e) => setOutstationStops(e.target.value)}
                                    placeholder="e.g. 3"
                                    className="w-full p-3 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Tourist Places</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={placeInput}
                                    onChange={(e) => setPlaceInput(e.target.value)}
                                    placeholder="Add a place (e.g. Charminar)"
                                    className="flex-1 p-3 bg-slate-50 rounded-xl text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-100"
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddPlace()}
                                />
                                <button onClick={handleAddPlace} className="p-3 bg-slate-100 rounded-xl hover:bg-slate-200 font-bold text-slate-600">+</button>
                            </div>
                            {touristPlaces.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {touristPlaces.map((place, idx) => (
                                        <span key={idx} className="px-2 py-1 bg-blue-50 text-[#1A3A86] text-xs font-bold rounded-lg flex items-center gap-1">
                                            {place}
                                            <button onClick={() => setTouristPlaces(touristPlaces.filter((_, i) => i !== idx))}><X size={12} /></button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {rideType === 'city' && (
                    <div className="flex-1 overflow-y-auto mb-4">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Recent Locations</h3>
                        <div className="space-y-2">
                            {HYDERABAD_LOCATIONS.slice(0, 3).map((loc, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleLocationSelect(loc, 'dropoff')}
                                    className="w-full flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-all text-left group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:shadow-sm transition-all">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">{loc.name}</p>
                                        <p className="text-xs text-slate-500">{loc.address}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-auto">
                    <ShineButton
                        text="Next"
                        onClick={handleNext}
                        disabled={!pickup || !dropoff}
                        className="w-full"
                    />
                </div>
            </div>
        );
    }

    // 2 & 3. PICKUP / DROPOFF SELECTION
    if (panelState === 'pickup_select' || panelState === 'dropoff_select') {
        const isPickup = panelState === 'pickup_select';
        return (
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-right-8 duration-300">
                {renderHeader(isPickup ? 'Pickup Location' : 'Drop Location', () => setPanelState('initial'))}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        autoFocus
                        type="text"
                        placeholder={isPickup ? "Search pickup location" : "Search destination"}
                        className="w-full h-14 pl-12 pr-12 bg-slate-50 rounded-2xl text-base font-medium text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#1A3A86]/10 transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-all animate-in fade-in zoom-in duration-200"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>
                {isPickup && (
                    <button
                        onClick={handleUseCurrentLocation}
                        className="flex items-center gap-4 p-4 mb-4 bg-blue-50/50 hover:bg-blue-50 text-[#1A3A86] rounded-2xl transition-all"
                    >
                        <Navigation size={20} className="fill-current" />
                        <span className="font-semibold">Use Current Location</span>
                    </button>
                )}
                <div className="flex-1 overflow-y-auto -mx-2 px-2">
                    {suggestions.map((loc, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleLocationSelect(loc, isPickup ? 'pickup' : 'dropoff')}
                            className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all text-left border-b border-slate-50 last:border-0"
                        >
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">{loc.name}</p>
                                <p className="text-xs text-slate-500">{loc.address}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // 4. RIDE TYPE SELECTION
    if (panelState === 'ride_select') {
        return (
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Choose a Ride', () => setPanelState('initial'))}
                <div className="flex-1 overflow-y-auto space-y-3 -mx-2 px-2 pb-4">
                    {VEHICLE_TYPES.map((vehicle) => (
                        <button
                            key={vehicle.id}
                            onClick={() => handleVehicleSelect(vehicle)}
                            className={`
                                w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left group
                                ${selectedVehicle.id === vehicle.id
                                    ? 'border-[#1A3A86] bg-blue-50/30 shadow-sm'
                                    : 'border-transparent bg-slate-50 hover:bg-slate-100'}
                            `}
                        >
                            <div className="w-16 h-12 flex items-center justify-center">
                                <vehicle.icon size={32} className="text-slate-700" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                    <h3 className="font-bold text-slate-900 text-lg">{vehicle.name}</h3>
                                    <span className="font-bold text-slate-900 text-lg">₹{vehicle.price}</span>
                                </div>
                                <div className="flex justify-between items-center text-xs text-slate-500">
                                    <span>{vehicle.desc}</span>
                                    <span>{vehicle.eta} away</span>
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
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Fare Estimate', () => setPanelState('ride_select'))}
                <div className="flex-1 space-y-6">
                    <div className="bg-slate-50 p-5 rounded-2xl space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="mt-1.5 w-2 h-2 rounded-full bg-[#1A3A86]"></div>
                            <div>
                                <p className="text-xs text-slate-500 font-bold uppercase">Pickup</p>
                                <p className="text-sm font-semibold text-slate-900">{pickup?.name || 'Current Location'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="mt-1.5 w-2 h-2 rounded-full bg-[#20B59A]"></div>
                            <div>
                                <p className="text-xs text-slate-500 font-bold uppercase">Dropoff</p>
                                <p className="text-sm font-semibold text-slate-900">{dropoff?.name}</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Base Fare</span>
                            <span>₹50.00</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Distance Charges</span>
                            <span>₹{selectedVehicle.price - 70}</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Taxes & Fees</span>
                            <span>₹20.00</span>
                        </div>
                        <div className="h-px bg-slate-100 my-2"></div>
                        <div className="flex justify-between text-lg font-bold text-slate-900">
                            <span>Total</span>
                            <span>₹{selectedVehicle.price}</span>
                        </div>
                    </div>
                </div>
                <div className="mt-auto pt-4">
                    <ShineButton
                        text="Continue"
                        onClick={() => setPanelState('payment_select')}
                        className="w-full"
                    />
                </div>
            </div>
        );
    }

    // 6. PAYMENT SELECTION
    if (panelState === 'payment_select') {
        return (
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Payment Method', () => setPanelState('fare_estimate'))}
                <div className="space-y-3">
                    {[
                        { id: 'cash', label: 'Cash', icon: Banknote },
                        { id: 'upi', label: 'UPI', icon: Wallet },
                        { id: 'card', label: 'Card', icon: CreditCard },
                    ].map((method) => (
                        <button
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id as 'cash' | 'upi' | 'card')}
                            className={`
                                w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left
                                ${paymentMethod === method.id
                                    ? 'border-[#1A3A86] bg-blue-50/30'
                                    : 'border-slate-100 hover:border-slate-200'}
                            `}
                        >
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center
                                ${paymentMethod === method.id ? 'bg-[#1A3A86] text-white' : 'bg-slate-100 text-slate-500'}
                            `}>
                                <method.icon size={20} />
                            </div>
                            <span className="font-semibold text-slate-900 flex-1">{method.label}</span>
                            {paymentMethod === method.id && (
                                <div className="w-4 h-4 rounded-full bg-[#1A3A86] ring-2 ring-blue-100"></div>
                            )}
                        </button>
                    ))}
                </div>
                <div className="mt-auto pt-4">
                    <ShineButton
                        text="Continue"
                        onClick={() => setPanelState('confirm')}
                        className="w-full"
                    />
                </div>
            </div >
        );
    }

    // 7. CONFIRM BOOKING
    if (panelState === 'confirm') {
        return (
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-right-8 duration-300">
                {renderHeader('Confirm Booking', () => setPanelState('payment_select'))}
                <div className="flex-1 space-y-6">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                            <div>
                                <p className="text-xs text-slate-500 font-bold uppercase mb-1">Vehicle</p>
                                <p className="font-bold text-slate-900">{selectedVehicle.name}</p>
                            </div>
                            <selectedVehicle.icon size={32} className="text-slate-700" />
                        </div>
                        <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                            <div>
                                <p className="text-xs text-slate-500 font-bold uppercase mb-1">Payment</p>
                                <p className="font-bold text-slate-900 capitalize">{paymentMethod}</p>
                            </div>
                            <div className="font-bold text-xl text-slate-900">₹{selectedVehicle.price}</div>
                        </div>
                    </div>
                </div>
                <div className="mt-auto pt-4">
                    <ShineButton
                        text="Confirm Ride"
                        onClick={onConfirmBooking}
                        bgColor="bg-[#20B59A]"
                        className="w-full shadow-teal-900/20"
                    />
                </div>
            </div>
        );
    }

    // 8. SEARCHING FOR DRIVER
    if (panelState === 'searching') {
        return (
            <div className="h-full flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
                <div className="relative w-32 h-32 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 bg-[#1A3A86]/10 rounded-full animate-ping"></div>
                    <div className="absolute inset-4 bg-[#1A3A86]/20 rounded-full animate-pulse"></div>
                    <div className="relative z-10 bg-white p-4 rounded-full shadow-xl">
                        <Car size={40} className="text-[#1A3A86]" />
                    </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Finding your ride...</h3>
                <p className="text-slate-500 text-center max-w-[200px]">Connecting you with nearby drivers</p>
                <div className="mt-12 w-full">
                    <Button variant="outline" onClick={onCancelTrip} className="w-full border-slate-200 text-slate-600">
                        Cancel Request
                    </Button>
                </div>
            </div>
        );
    }

    // 9. DRIVER ASSIGNED / ARRIVING
    if (panelState === 'assigned' || panelState === 'arriving') {
        return (
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-bottom-8 duration-500">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <p className="text-sm font-medium text-slate-500">
                            {panelState === 'arriving' ? 'Driver Arriving' : 'Driver Assigned'}
                        </p>
                        <h2 className="text-2xl font-bold text-slate-900">{tripEta || '2 min'}</h2>
                    </div>
                    <div className="px-3 py-1 bg-[#20B59A]/10 text-[#20B59A] text-xs font-bold rounded-full uppercase tracking-wider">
                        On the way
                    </div>
                </div>

                {/* Driver Card */}
                <div className="bg-slate-50 p-4 rounded-2xl mb-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 rounded-full bg-slate-200 overflow-hidden">
                            {/* Placeholder Avatar */}
                            <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500 font-bold text-xl">
                                {assignedDriver?.name?.charAt(0) || 'D'}
                            </div>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-900 text-lg">{assignedDriver?.name || 'Driver'}</h3>
                            <div className="flex items-center gap-1 text-slate-600 text-sm">
                                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                                <span>{assignedDriver?.rating || '4.8'}</span>
                                <span>•</span>
                                <span>{assignedDriver?.vehicleModel || 'Sedan'}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-slate-900">{assignedDriver?.vehicleNumber || 'TS09'}</p>
                            <p className="text-xs text-slate-500">White Swift</p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                            <Phone size={18} />
                            Call
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                            <MessageSquare size={18} />
                            Message
                        </button>
                    </div>
                </div>

                {/* Trip Route */}
                <div className="flex-1 space-y-6">
                    <div className="flex items-start gap-3">
                        <div className="mt-1.5 w-2 h-2 rounded-full bg-[#1A3A86]"></div>
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase">Pickup</p>
                            <p className="text-sm font-semibold text-slate-900">{pickup?.name}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="mt-1.5 w-2 h-2 rounded-full bg-[#20B59A]"></div>
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase">Dropoff</p>
                            <p className="text-sm font-semibold text-slate-900">{dropoff?.name}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-auto">
                    <Button variant="outline" onClick={onCancelTrip} className="w-full border-red-100 text-red-600 hover:bg-red-50 hover:text-red-700">
                        Cancel Ride
                    </Button>
                </div>
            </div>
        );
    }

    // 10. TRIP IN PROGRESS
    if (panelState === 'in_progress') {
        return (
            <div className="h-full flex flex-col p-6 animate-in slide-in-from-bottom-8 duration-500">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Heading to destination</p>
                        <h2 className="text-2xl font-bold text-slate-900">{tripEta || '15 min'}</h2>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#1A3A86] animate-pulse">
                        <Navigation size={24} className="fill-current" />
                    </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                            {assignedDriver?.name?.charAt(0)}
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">{assignedDriver?.name}</h3>
                            <p className="text-sm text-slate-500">{assignedDriver?.vehicleModel} • {assignedDriver?.vehicleNumber}</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900 mb-4">Safety Tools</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="p-4 bg-white border border-slate-200 rounded-xl text-left hover:bg-slate-50 transition-all">
                            <Shield size={24} className="text-[#1A3A86] mb-2" />
                            <p className="font-semibold text-slate-900 text-sm">Share Ride</p>
                        </button>
                        <button className="p-4 bg-white border border-slate-200 rounded-xl text-left hover:bg-slate-50 transition-all">
                            <Phone size={24} className="text-red-500 mb-2" />
                            <p className="font-semibold text-slate-900 text-sm">Emergency</p>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // 11. TRIP COMPLETED / RATING
    if (panelState === 'completed') {
        return (
            <div className="h-full flex flex-col items-center justify-center p-6 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 rounded-full bg-[#20B59A]/10 flex items-center justify-center text-[#20B59A] mb-6">
                    <Star size={40} className="fill-current" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Ride Completed!</h2>
                <p className="text-slate-500 mb-8">How was your ride with {assignedDriver?.name}?</p>

                <div className="flex gap-2 mb-8">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} className="p-2 hover:scale-110 transition-transform">
                            <Star size={32} className="text-slate-200 hover:text-yellow-400 hover:fill-yellow-400 transition-colors" />
                        </button>
                    ))}
                </div>

                <div className="w-full space-y-3">
                    <ShineButton onClick={onReset} text="Submit Rating" className="w-full" />
                    <Button variant="ghost" onClick={onReset} className="w-full text-slate-500">
                        Skip
                    </Button>
                </div>
            </div>
        );
    }

    return null;
};
