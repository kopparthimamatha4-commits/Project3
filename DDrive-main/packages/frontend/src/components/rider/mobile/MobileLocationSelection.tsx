import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { FaMapMarkerAlt, FaLocationArrow, FaPlus, FaClock, FaEllipsisV, FaCar, FaMotorcycle, FaStar, FaArrowLeft, FaTimes, FaSearch, FaChevronDown } from 'react-icons/fa';
import { BiCurrentLocation } from 'react-icons/bi';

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

    // Selection State
    const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
    const [dropoffLocation, setDropoffLocation] = useState<Location | null>(initialDestination ? { ...initialDestination, lat: 17.4435, lng: 78.3772 } : null);

    // UI State
    const [activeInput, setActiveInput] = useState<'pickup' | 'dropoff' | null>('pickup');

    // Preference State
    const [vehicleType, setVehicleType] = useState<'four_wheeler' | 'two_wheeler'>('four_wheeler');
    const [driverType, setDriverType] = useState<'standard' | 'premium'>('standard');

    // Filter Suggestions
    const filteredLocations = useMemo(() => {
        const query = activeInput === 'pickup' ? pickupQuery : dropoffQuery;
        if (!query) return HYDERABAD_LOCATIONS;
        return HYDERABAD_LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()) || l.address.toLowerCase().includes(query.toLowerCase()));
    }, [pickupQuery, dropoffQuery, activeInput]);

    const handleLocationSelect = (loc: Location) => {
        if (activeInput === 'pickup') {
            setPickupLocation(loc);
            setPickupQuery(loc.name);
            setActiveInput('dropoff');
        } else if (activeInput === 'dropoff') {
            setDropoffLocation(loc);
            setDropoffQuery(loc.name);
            setActiveInput(null);
        }
    };

    const isRouteReady = pickupLocation && dropoffLocation && !activeInput;

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 font-sans">
            {/* 1. Sticky Header & Inputs */}
            <div className="bg-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] z-30 sticky top-0">
                <div className="flex items-center gap-2 p-3 pb-0">
                    <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-700 transition-colors">
                        <FaArrowLeft size={14} />
                    </button>
                    <h1 className="text-sm font-bold text-slate-900">Plan Ride</h1>
                </div>

                <div className="px-4 pb-4 pt-2">
                    <div className="flex gap-3 relative">
                        {/* Connector */}
                        <div className="flex flex-col items-center pt-3 gap-0.5 absolute left-0 top-0 bottom-0 w-4">
                            <div className="text-green-600 shrink-0">
                                <BiCurrentLocation size={16} />
                            </div>
                            <div className="w-[1px] bg-slate-200 grow my-0.5 border-l border-dashed border-slate-300"></div>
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
                                    className="bg-transparent w-full text-xs font-bold text-slate-900 outline-none placeholder:text-slate-400"
                                    autoFocus
                                />
                                {pickupLocation ? <div onClick={() => { setPickupQuery(''); setPickupLocation(null); setActiveInput('pickup') }}><FaTimes size={10} className="text-slate-400" /></div> : <FaSearch size={10} className="text-slate-400 shrink-0" />}
                            </div>

                            {/* Dropoff Input */}
                            <div className={`bg-slate-50 px-3 py-2 rounded-lg flex items-center justify-between transition-ring ${activeInput === 'dropoff' ? 'ring-2 ring-slate-900 bg-white' : ''}`}>
                                <input
                                    value={dropoffQuery}
                                    onChange={(e) => setDropoffQuery(e.target.value)}
                                    onFocus={() => setActiveInput('dropoff')}
                                    placeholder="Where to?"
                                    className="bg-transparent w-full text-xs font-bold text-slate-900 outline-none placeholder:text-slate-400"
                                />
                                {dropoffLocation ? <div onClick={() => { setDropoffQuery(''); setDropoffLocation(null); setActiveInput('dropoff') }}><FaTimes size={10} className="text-slate-400" /></div> : <FaPlus size={8} className="text-slate-400 shrink-0" />}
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
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 pl-1">Suggestions</h3>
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
                                        <div className="text-xs font-bold text-slate-700">{loc.name}</div>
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
                            {/* Vehicle Type Dropdown */}
                            <div className="relative group">
                                <button
                                    onClick={() => setVehicleType(vehicleType === 'four_wheeler' ? 'two_wheeler' : 'four_wheeler')}
                                    className="bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 flex items-center gap-2 active:bg-slate-50 transition-all"
                                >
                                    {vehicleType === 'four_wheeler' ? <FaCar className="text-slate-700" size={12} /> : <FaMotorcycle className="text-slate-700" size={12} />}
                                    <span className="text-[10px] font-bold text-slate-700">{vehicleType === 'four_wheeler' ? 'My Car' : 'My Bike'}</span>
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
                                    <span className="text-[10px] font-bold text-slate-700">{driverType === 'standard' ? 'Standard' : 'Premium'}</span>
                                    <FaChevronDown size={8} className="text-slate-400" />
                                </button>
                            </div>
                        </div>

                        {/* MINIMIZED MAP CARD */}
                        <div className="mx-4 rounded-xl shadow-sm border border-slate-200 p-1 bg-white relative shrink-0">
                            <div className="w-full h-[160px] rounded-lg overflow-hidden relative border border-slate-100">
                                <RouteMap pickup={pickupLocation!} dropoff={dropoffLocation!} />
                                {/* Overlay Stats */}
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold shadow-sm border border-slate-200 z-[400] flex items-center gap-1">
                                    <FaClock size={8} className="text-slate-500" />
                                    <span>24 min • 8.2 km</span>
                                </div>
                            </div>
                        </div>

                        {/* CTA BUTTON BELOW MAP */}
                        <div className="px-4 py-3">
                            <button
                                onClick={() => onFindDrivers({ pickup: pickupLocation, dropoff: dropoffLocation, vehicleType, driverType })}
                                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-xs shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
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
        </div>
    );
};

