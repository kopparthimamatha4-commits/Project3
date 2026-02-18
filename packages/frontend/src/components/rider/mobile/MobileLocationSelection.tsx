import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { FaMapMarkerAlt, FaLocationArrow, FaPlus, FaClock, FaEllipsisV, FaCar, FaMotorcycle, FaStar, FaArrowLeft, FaTimes, FaSearch, FaChevronDown, FaUserPlus, FaRegUser, FaMobileAlt } from 'react-icons/fa';
import { BiCurrentLocation } from 'react-icons/bi';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';

// Dynamic import for Leaflet Map to avoid SSR issues
const RouteMap = dynamic(() => import('@/components/common/RouteMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-100 animate-pulse rounded-lg flex items-center justify-center text-xs text-slate-400">Loading Map...</div>
});

interface Location {
    name: string;
    address: string;
    lat: number;
    lng: number;
    icon?: React.ReactNode;
}

interface Stop {
    id: string;
    query: string;
    location: Location | null;
}

interface MobileLocationSelectionProps {
    onBack: () => void;
    onFindDrivers: (data: any) => void;
    initialDestination?: any;
}

const HYDERABAD_LOCATIONS: Location[] = [
    { name: 'Airport (RGIA)', address: 'Shamshabad, Hyderabad', lat: 17.2403, lng: 78.4294, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Ameerpet', address: 'Hyderabad', lat: 17.4375, lng: 78.4482, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Banjara Hills', address: 'Hyderabad', lat: 17.4123, lng: 78.4382, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Charminar', address: 'Old City, Hyderabad', lat: 17.3616, lng: 78.4747, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Current Location', address: 'Gachibowli', lat: 17.4401, lng: 78.3489, icon: <FaLocationArrow size={10} className='text-blue-500' /> }, // Mock Current
    { name: 'Gachibowli', address: 'Hyderabad', lat: 17.4401, lng: 78.3489, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Hitech City', address: 'Madhapur, Hyderabad', lat: 17.4435, lng: 78.3772, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'IKEA Hyderabad', address: 'Mindspace, Hitech City', lat: 17.4399, lng: 78.3756, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Jubilee Hills', address: 'Hyderabad', lat: 17.4326, lng: 78.4071, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Kondapur', address: 'Hyderabad', lat: 17.4622, lng: 78.3568, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Madhapur', address: 'Hyderabad', lat: 17.4483, lng: 78.3915, icon: <FaMapMarkerAlt size={10} /> },
    { name: 'Secunderabad', address: 'Hyderabad', lat: 17.4399, lng: 78.4983, icon: <FaMapMarkerAlt size={10} /> },
];

export const MobileLocationSelection: React.FC<MobileLocationSelectionProps> = ({ onBack, onFindDrivers, initialDestination }) => {
    // Inputs State
    const [pickupQuery, setPickupQuery] = useState('');
    const [dropoffQuery, setDropoffQuery] = useState(initialDestination?.name || '');
    const [stops, setStops] = useState<Stop[]>([]);

    // Selection State
    const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
    const [dropoffLocation, setDropoffLocation] = useState<Location | null>(initialDestination ? { ...initialDestination, lat: 17.4435, lng: 78.3772 } : null);

    // Sync pickup with current location
    const { location: realLoc } = useCurrentLocation();
    useEffect(() => {
        if (realLoc?.name && (!pickupQuery || pickupQuery === 'Locating...' || pickupQuery === 'Hyderabad')) {
            setPickupQuery(realLoc.name);
            setPickupLocation(realLoc);
        }
    }, [realLoc]);

    // Booking For State
    const [bookingFor, setBookingFor] = useState<{ type: 'me' | 'other', name?: string, phone?: string }>({ type: 'me' });
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [contactName, setContactName] = useState('');
    const [contactPhone, setContactPhone] = useState('');

    // UI State
    const [activeInput, setActiveInput] = useState<'pickup' | 'dropoff' | string | null>('pickup');

    // Preference State
    const [vehicleType, setVehicleType] = useState<'four_wheeler' | 'two_wheeler'>('four_wheeler');
    const [driverType, setDriverType] = useState<'standard' | 'premium'>('standard');

    // Filter Suggestions
    const filteredLocations = useMemo(() => {
        let query = '';
        if (activeInput === 'pickup') query = pickupQuery;
        else if (activeInput === 'dropoff') query = dropoffQuery;
        else if (typeof activeInput === 'string' && activeInput.startsWith('stop_')) {
            const stop = stops.find(s => s.id === activeInput);
            query = stop ? stop.query : '';
        }

        const baseLocations = [...HYDERABAD_LOCATIONS];

        // Replace mock Current Location with real one if available
        if (realLoc) {
            const currentIdx = baseLocations.findIndex(l => l.name === 'Current Location');
            if (currentIdx !== -1) {
                baseLocations[currentIdx] = {
                    name: 'Current Location',
                    address: realLoc.name || realLoc.address || 'Detected Location',
                    lat: realLoc.lat,
                    lng: realLoc.lng,
                    icon: <FaLocationArrow size={10} className='text-blue-500' />
                };
            }
        }

        if (!query) return baseLocations;
        return baseLocations.filter(l => l.name.toLowerCase().includes(query.toLowerCase()) || l.address.toLowerCase().includes(query.toLowerCase()));
    }, [pickupQuery, dropoffQuery, activeInput, stops, realLoc]);

    const handleLocationSelect = (loc: Location) => {
        if (activeInput === 'pickup') {
            setPickupLocation(loc);
            setPickupQuery(loc.name);
            setActiveInput(stops.length > 0 ? stops[0].id : 'dropoff');
        } else if (activeInput === 'dropoff') {
            setDropoffLocation(loc);
            setDropoffQuery(loc.name);
            setActiveInput(null);
        } else if (typeof activeInput === 'string' && activeInput.startsWith('stop_')) {
            const index = stops.findIndex(s => s.id === activeInput);
            if (index !== -1) {
                const newStops = [...stops];
                newStops[index] = { ...newStops[index], location: loc, query: loc.name };
                setStops(newStops);
                // Next input logic
                const nextIndex = index + 1;
                if (nextIndex < stops.length) {
                    setActiveInput(stops[nextIndex].id);
                } else {
                    setActiveInput('dropoff');
                }
            }
        }
    };

    const handleAddStop = () => {
        if (stops.length < 2) { // Limit to 2 stops
            const newStop = { id: `stop_${Date.now()}`, query: '', location: null };
            setStops([...stops, newStop]);
        }
    };

    const handleRemoveStop = (id: string) => {
        setStops(stops.filter(s => s.id !== id));
    };

    const handleStopChange = (id: string, val: string) => {
        setStops(stops.map(s => s.id === id ? { ...s, query: val } : s));
    };

    const handleConfirmContact = () => {
        if (contactName && contactPhone) {
            setBookingFor({ type: 'other', name: contactName, phone: contactPhone });
            setIsContactModalOpen(false);
        }
    };

    const isRouteReady = pickupLocation && dropoffLocation && !activeInput && stops.every(s => s.location !== null);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 font-sans relative">
            {/* 1. Sticky Header & Inputs */}
            <div className="bg-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] z-30 sticky top-0">
                <div className="flex items-center justify-between p-3 pb-0">
                    <div className="flex items-center gap-2">
                        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-700 transition-colors">
                            <FaArrowLeft size={14} />
                        </button>
                        <h1 className="text-sm font-bold text-slate-900">Plan Ride</h1>
                    </div>

                    {/* For Me Dropdown */}
                    <div className="relative z-50">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                console.log('[MobileLocationSelection] Toggling dropdown, new state:', !isDropdownOpen);
                                setIsDropdownOpen(!isDropdownOpen);
                            }}
                            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-full transition-colors outline-none focus:ring-2 focus:ring-slate-400"
                        >
                            <span className="text-[10px] bg-transparent text-slate-700 max-w-[80px] truncate">
                                {bookingFor.type === 'me' ? 'For Me' : (bookingFor.name || 'Friend')}
                            </span>
                            <FaChevronDown size={8} className="text-slate-500" />
                        </button>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <>
                                <div className="fixed inset-0 z-[60]" onClick={() => setIsDropdownOpen(false)}></div>
                                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-slate-100 z-[70] py-1 overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setBookingFor({ type: 'me' });
                                            setIsDropdownOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-3 text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors ${bookingFor.type === 'me' ? 'text-slate-900 bg-slate-50' : 'text-slate-600'}`}
                                    >
                                        <div className={`w-2 h-2 rounded-full ${bookingFor.type === 'me' ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
                                        Myself
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setIsContactModalOpen(true);
                                            setIsDropdownOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-3 text-xs flex items-center gap-2 hover:bg-slate-50 transition-colors ${bookingFor.type === 'other' ? 'text-slate-900 bg-slate-50' : 'text-slate-600'}`}
                                    >
                                        <div className={`w-2 h-2 rounded-full ${bookingFor.type === 'other' ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
                                        Someone else
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="px-4 pb-4 pt-4">
                    <div className="flex gap-3 relative">
                        {/* Connector */}
                        <div className="flex flex-col items-center pt-3 gap-0.5 absolute left-0 top-0 bottom-0 w-4">
                            <div className="text-green-600 shrink-0">
                                <BiCurrentLocation size={16} />
                            </div>
                            <div className="w-[1px] bg-slate-200 grow my-0.5 border-l border-dashed border-slate-300"></div>
                            {stops.map((_, idx) => (
                                <React.Fragment key={idx}>
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0"></div>
                                    <div className="w-[1px] bg-slate-200 grow my-0.5 border-l border-dashed border-slate-300"></div>
                                </React.Fragment>
                            ))}
                            <div className="text-red-500 shrink-0">
                                <FaMapMarkerAlt size={14} />
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col gap-2 ml-6">
                            {/* Pickup Input */}
                            <div className={`bg-slate-50 px-3 py-2 rounded-lg flex items-center justify-between transition-ring ${activeInput === 'pickup' ? 'ring-2 ring-slate-900 bg-white' : ''}`}>
                                <input
                                    value={pickupQuery}
                                    onChange={(e) => setPickupQuery(e.target.value)}
                                    onFocus={() => setActiveInput('pickup')}
                                    placeholder="Pickup location"
                                    className="bg-transparent w-full text-xs text-slate-900 outline-none placeholder:text-slate-400"
                                    autoFocus
                                />
                                {pickupLocation ? <div onClick={() => { setPickupQuery(''); setPickupLocation(null); setActiveInput('pickup') }}><FaTimes size={10} className="text-slate-400" /></div> : <FaSearch size={10} className="text-slate-400 shrink-0" />}
                            </div>

                            {/* Stops Inputs */}
                            {stops.map((stop) => (
                                <div key={stop.id} className={`bg-slate-50 px-3 py-2 rounded-lg flex items-center justify-between transition-ring ${activeInput === stop.id ? 'ring-2 ring-slate-900 bg-white' : ''}`}>
                                    <input
                                        value={stop.query}
                                        onChange={(e) => handleStopChange(stop.id, e.target.value)}
                                        onFocus={() => setActiveInput(stop.id)}
                                        placeholder="Add stop"
                                        className="bg-transparent w-full text-xs text-slate-900 outline-none placeholder:text-slate-400"
                                    />
                                    <div onClick={() => handleRemoveStop(stop.id)} className="p-1 cursor-pointer"><FaTimes size={10} className="text-slate-400" /></div>
                                </div>
                            ))}

                            {/* Dropoff Input + Add Button */}
                            <div className="flex items-center gap-2">
                                <div className={`flex-1 bg-slate-50 px-3 py-2 rounded-lg flex items-center justify-between transition-ring ${activeInput === 'dropoff' ? 'ring-2 ring-slate-900 bg-white' : ''}`}>
                                    <input
                                        value={dropoffQuery}
                                        onChange={(e) => setDropoffQuery(e.target.value)}
                                        onFocus={() => setActiveInput('dropoff')}
                                        placeholder="Where to?"
                                        className="bg-transparent w-full text-xs text-slate-900 outline-none placeholder:text-slate-400"
                                    />
                                    {dropoffLocation ? <div onClick={() => { setDropoffQuery(''); setDropoffLocation(null); setActiveInput('dropoff') }}><FaTimes size={10} className="text-slate-400" /></div> : null}
                                </div>

                                {/* Add Stop Button */}
                                {stops.length < 2 && (
                                    <button onClick={handleAddStop} className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-lg text-slate-500 hover:bg-slate-200 transition-colors">
                                        <FaPlus size={10} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Content Area */}
            <div className="flex-1 overflow-y-auto bg-slate-50">
                {activeInput ? (
                    // SUGGESTIONS LIST
                    <div className="p-4">
                        <h3 className="text-[10px] text-slate-400 uppercase tracking-wider mb-2 pl-1">Suggestions</h3>
                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                            {filteredLocations.map((loc, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleLocationSelect(loc)}
                                    className="w-full flex items-center gap-3 p-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 text-left active:bg-slate-100 transition-colors"
                                >
                                    <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                        {loc.icon || <FaMapMarkerAlt size={10} />}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs text-slate-700">{loc.name}</div>
                                        <div className="text-[10px] text-slate-400 truncate">{loc.address}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : isRouteReady ? (
                    <div className="flex flex-col h-full">
                        {/* SELECTIONS (Dropdown Button Type) */}
                        <div className="px-4 pt-3 pb-2 flex gap-2">
                            {/* ... (Existing Dropdowns) */}
                            {/* Vehicle Type Dropdown */}
                            <div className="relative group">
                                <button
                                    onClick={() => setVehicleType(vehicleType === 'four_wheeler' ? 'two_wheeler' : 'four_wheeler')}
                                    className="bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 flex items-center gap-2 active:bg-slate-50 transition-all"
                                >
                                    {vehicleType === 'four_wheeler' ? <FaCar className="text-slate-700" size={12} /> : <FaMotorcycle className="text-slate-700" size={12} />}
                                    <span className="text-[10px] text-slate-700">{vehicleType === 'four_wheeler' ? 'My Car' : 'My Bike'}</span>
                                    <FaChevronDown size={8} className="text-slate-400" />
                                </button>
                            </div>

                            {/* Driver Type Dropdown */}
                            <div className="relative group">
                                <button
                                    onClick={() => setDriverType(driverType === 'standard' ? 'premium' : 'standard')}
                                    className="bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 flex items-center gap-2 active:bg-slate-50 transition-all"
                                >
                                    <div className={`w-1.5 h-1.5 rounded-full ${driverType === 'standard' ? 'bg-blue-500' : 'bg-amber-500'}`}></div>
                                    <span className="text-[10px] text-slate-700">{driverType === 'standard' ? 'Standard' : 'Premium'}</span>
                                    <FaChevronDown size={8} className="text-slate-400" />
                                </button>
                            </div>
                        </div>

                        {/* MINIMIZED MAP CARD */}
                        <div className="mx-4 rounded-xl shadow-sm border border-slate-200 p-1 bg-white relative shrink-0">
                            <div className="w-full h-[160px] rounded-lg overflow-hidden relative border border-slate-100">
                                <RouteMap
                                    pickup={pickupLocation!}
                                    dropoff={dropoffLocation!}
                                    stops={stops.map(s => s.location!).filter(Boolean)}
                                />
                                {/* Overlay Stats */}
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] shadow-sm border border-slate-200 z-[400] flex items-center gap-1">
                                    <FaClock size={8} className="text-slate-500" />
                                    <span>24 min • 8.2 km</span>
                                </div>
                            </div>
                        </div>

                        {/* Booking For Info (if other) */}
                        {bookingFor.type === 'other' && (
                            <div className="mx-4 mt-3 bg-indigo-50 border border-indigo-100 p-3 rounded-lg flex items-center gap-3">
                                <div className="p-2 bg-white rounded-full text-indigo-500 shadow-sm"><FaUserPlus size={12} /></div>
                                <div>
                                    <div className="text-[10px] font-medium text-indigo-900">Ride for {bookingFor.name}</div>
                                    <div className="text-[9px] text-indigo-500 font-mono">{bookingFor.phone}</div>
                                </div>
                            </div>
                        )}

                        {/* CTA BUTTON BELOW MAP */}
                        <div className="px-4 py-3">
                            <button
                                onClick={() => onFindDrivers({ pickup: pickupLocation, dropoff: dropoffLocation, stops, vehicleType, driverType, bookingFor })}
                                className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium text-xs shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                <span>Find Drivers</span>
                            </button>
                        </div>
                    </div>
                ) : (
                    // Default State (Shouldn't happen often if activeInput is defaulted to 'pickup')
                    <div className="p-10 text-center text-slate-300 text-xs">select location...</div>
                )}
            </div>

            {/* Book For Someone Else Modal */}
            {isContactModalOpen && (
                <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-6">
                    <div className="bg-white w-full max-w-[320px] rounded-[32px] p-6 shadow-2xl border border-slate-100 transform transition-all">

                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Guest Ride</h3>
                                <p className="text-[11px] text-slate-400 mt-1">Book for a friend or family member</p>
                            </div>
                            <button
                                onClick={() => setIsContactModalOpen(false)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                            >
                                <FaTimes size={12} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Name Input */}
                            <div className="group bg-slate-50 hover:bg-slate-100 focus-within:bg-white rounded-2xl px-5 py-3 transition-all border border-transparent focus-within:border-slate-900 focus-within:shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]">
                                <label className="block text-[9px] text-slate-400 uppercase tracking-wider mb-1 group-focus-within:text-slate-900 transition-colors">Name</label>
                                <div className="flex items-center gap-3">
                                    <FaRegUser className="text-slate-300 group-focus-within:text-slate-900 transition-colors" size={12} />
                                    <input
                                        value={contactName}
                                        onChange={(e) => setContactName(e.target.value)}
                                        className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-300"
                                        placeholder="Enter name"
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {/* Phone Input */}
                            <div className="group bg-slate-50 hover:bg-slate-100 focus-within:bg-white rounded-2xl px-5 py-3 transition-all border border-transparent focus-within:border-slate-900 focus-within:shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]">
                                <label className="block text-[9px] text-slate-400 uppercase tracking-wider mb-1 group-focus-within:text-slate-900 transition-colors">Mobile Number</label>
                                <div className="flex items-center gap-3">
                                    <FaMobileAlt className="text-slate-300 group-focus-within:text-slate-900 transition-colors" size={12} />
                                    <input
                                        value={contactPhone}
                                        onChange={(e) => setContactPhone(e.target.value)}
                                        className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-300"
                                        placeholder="Enter number"
                                        type="tel"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleConfirmContact}
                                disabled={!contactName || !contactPhone}
                                className="w-full mt-4 bg-slate-900 text-white py-4 rounded-2xl font-medium text-sm shadow-xl shadow-slate-900/20 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 transition-all"
                            >
                                Confirm Details
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
