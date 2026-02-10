import React, { useState, useEffect, useRef } from 'react';
import {
    FaLocationArrow, FaCar, FaMotorcycle, FaChevronDown,
    FaCreditCard, FaStar, FaPhoneAlt, FaCommentAlt,
    FaShieldAlt, FaTimes, FaExchangeAlt, FaHome, FaBriefcase,
    FaInfoCircle, FaClock, FaPlus, FaCalendarAlt, FaUser, FaUserFriends, FaDumbbell, FaPray, FaMapMarkerAlt, FaDotCircle, FaHistory, FaHeart
} from 'react-icons/fa';

/**
 * DesktopBookingFlow
 * Redesigned generic Booking Flow
 */

interface DesktopBookingFlowProps {
    onFindDrivers: (data: any) => void;
    destFromParent?: any;
    currentLocationName?: string;
    onLocationChange?: (pickup: string, dropoff: string) => void;
    onPhaseChange?: (phase: 'search' | 'confirm') => void;
    estimate?: { distance: string; duration: string; rawDistance?: number; rawDuration?: number } | null;
    fares?: any[];
    // Ignored props preservation to prevent breaking parent usage if not strict
    view?: any;
    user?: any;
    bookingData?: any;
    setBookingData?: any;
    otp?: any;
    assignedDriver?: any;
    onViewChange?: any;
    onCallDriver?: any;
}

export const DesktopBookingFlow: React.FC<DesktopBookingFlowProps> = ({
    onFindDrivers,
    destFromParent,
    currentLocationName = 'Current Location',
    onLocationChange,
    onPhaseChange,
    estimate,
    fares = []
}) => {
    // Phase 1: Search & Config
    // Phase 2: Confirmation
    const [phase, setPhase] = useState<'search' | 'confirm'>('search');

    useEffect(() => {
        if (onPhaseChange) onPhaseChange(phase);
    }, [phase, onPhaseChange]);

    // Inputs
    const [pickup, setPickup] = useState(currentLocationName);
    const [dropoff, setDropoff] = useState('');
    const [stops, setStops] = useState<string[]>([]);

    // Sync to parent for map updates
    const onLocationChangeRef = React.useRef(onLocationChange);
    useEffect(() => {
        onLocationChangeRef.current = onLocationChange;
    }, [onLocationChange]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (onLocationChangeRef.current) {
                onLocationChangeRef.current(pickup, dropoff);
            }
        }, 200); // 200ms debounce for faster response
        return () => clearTimeout(timer);
    }, [pickup, dropoff]);

    // UI State
    const [activeInput, setActiveInput] = useState<'pickup' | 'dropoff' | number | null>(null);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Scheduling
    const [isScheduled, setIsScheduled] = useState(false);
    const [scheduleTime, setScheduleTime] = useState('');

    // Configurations
    const [vehicleType, setVehicleType] = useState('mini');
    const [beneficiary, setBeneficiary] = useState('me');
    const [driverType, setDriverType] = useState('standard');
    const [savedVehicle, setSavedVehicle] = useState('');

    useEffect(() => {
        if (destFromParent) {
            setDropoff(destFromParent.name || destFromParent.address);
        }
    }, [destFromParent]);

    const handleSearchClick = () => {
        if (!dropoff) {
            alert("Please enter a destination");
            return;
        }
        setPhase('confirm');
    };

    const addStop = () => {
        setStops([...stops, '']);
    };

    const updateStop = (index: number, val: string) => {
        const newStops = [...stops];
        newStops[index] = val;
        setStops(newStops);
    };

    const removeStop = (index: number) => {
        const newStops = stops.filter((_, i) => i !== index);
        setStops(newStops);
    };

    const swapLocations = () => {
        const temp = pickup;
        setPickup(dropoff);
        setDropoff(temp);
    };

    // Mock Suggestions
    const suggestions = [
        "Apollo Hospital, Jubilee Hills",
        "Inorbit Mall, Madhapur",
        "Raidurg Metro Station",
        "Ikea Hyderabad",
        "Charminar, Old City",
        "Gachibowli Stadium"
    ].sort(); // Alphabetically sorted

    const handleSuggestionClick = (val: string) => {
        if (activeInput === 'pickup') setPickup(val);
        else if (activeInput === 'dropoff') setDropoff(val);
        else if (typeof activeInput === 'number') updateStop(activeInput, val);

        setShowSuggestions(false);
        setActiveInput(null);
    };

    // --- PHASE 1: INITIAL SCREEN (Search & Config) ---
    if (phase === 'search') {
        return (
            <div className="flex flex-col h-full font-sans text-slate-600 dark:text-slate-300">

                {/* Header Row: Minimal Title & For Me Action */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-lg font-semibold text-slate-800 dark:text-white mb-0 leading-tight">Where to?</h1>
                        <p className="text-slate-400 text-[11px] font-normal">Request a ride currently.</p>
                    </div>

                    <div className="relative">
                        <select
                            className="appearance-none bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-md py-1.5 pl-2.5 pr-7 text-[11px] font-medium text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer transition-colors border border-slate-100 dark:border-slate-700 hover:border-slate-300"
                            value={beneficiary}
                            onChange={(e) => setBeneficiary(e.target.value)}
                        >
                            <option value="me">For Me</option>
                            <option value="other">Someone Else</option>
                        </select>
                        <FaChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>
                </div>

                {/* WRAPPER: Input Box + Absolute Suggestions Dropdown - MINIMIZ & COMPACT */}
                <div className="relative z-[50] mb-4">

                    {/* 1. Compact Location Input Box */}
                    <div className="bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600 focus-within:border-blue-500/50 dark:focus-within:border-blue-400/50 focus-within:ring-1 focus-within:ring-blue-500/10 transition-all duration-200 group shadow-sm overflow-hidden relative z-10">

                        {/* Pickup Row */}
                        <div className="flex items-center gap-2.5 p-2.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-transparent/20 relative">
                            <FaDotCircle className="text-blue-600/80 shrink-0" size={10} />
                            <input
                                className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-200 font-medium placeholder:text-slate-400/80 placeholder:font-normal py-0.5 min-w-0"
                                placeholder="Pickup Location"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                onFocus={() => { setActiveInput('pickup'); setShowSuggestions(true); }}
                            />

                            {/* Schedule Button (Pickup Right) */}
                            <button
                                onClick={() => setIsScheduled(!isScheduled)}
                                className={`p-1.5 rounded-md transition-all shrink-0 ${isScheduled ? 'text-blue-600 bg-blue-50' : 'text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                                title="Schedule Ride"
                            >
                                <FaCalendarAlt size={11} />
                            </button>
                        </div>

                        {/* Stops */}
                        {stops.map((stop, index) => (
                            <div key={index} className="flex items-center gap-2.5 p-2.5 border-b border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-1 bg-slate-50/10">
                                <div className="w-3 flex justify-center"><FaDotCircle className="text-orange-400/80 shrink-0" size={8} /></div>
                                <input
                                    className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-200 font-medium placeholder:text-slate-400/80 placeholder:font-normal py-0.5"
                                    placeholder="Add stop"
                                    value={stop}
                                    onChange={(e) => updateStop(index, e.target.value)}
                                    onFocus={() => { setActiveInput(index); setShowSuggestions(true); }}
                                    autoFocus
                                />
                                <button onClick={() => removeStop(index)} className="text-slate-300 hover:text-red-500 transition-colors p-1">
                                    <FaTimes size={10} />
                                </button>
                            </div>
                        ))}

                        {/* Dropoff Row */}
                        <div className="flex items-center gap-2.5 p-2.5 bg-white dark:bg-transparent">
                            <FaMapMarkerAlt className="text-red-500/80 shrink-0" size={10} />
                            <input
                                className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-200 font-medium placeholder:text-slate-400/80 placeholder:font-normal py-0.5 min-w-0"
                                placeholder="Dropoff Location"
                                value={dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                                onFocus={() => { setActiveInput('dropoff'); setShowSuggestions(true); }}
                            />

                            {/* Add Stop Button (Dropoff Right) */}
                            <button
                                onClick={addStop}
                                className="p-1.5 text-slate-300 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-all shrink-0"
                                title="Add Stop"
                            >
                                <FaPlus size={11} />
                            </button>
                        </div>

                        {/* Minimal Swap Button */}
                        <div className="absolute right-9 top-1/2 -translate-y-1/2 z-30">
                            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-auto opacity-50"></div>
                            <button
                                onClick={swapLocations}
                                className="w-5 h-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-500 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.05)] active:scale-95 transform rotate-90 my-1"
                                title="Swap Locations"
                            >
                                <FaExchangeAlt size={8} />
                            </button>
                            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-auto opacity-50"></div>
                        </div>
                    </div>

                    {/* Suggestions List - Minimalist & Compact */}
                    {showSuggestions && (
                        <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white dark:bg-slate-900 rounded-lg shadow-xl ring-1 ring-black/5 dark:ring-white/10 overflow-hidden z-[1000] max-h-[300px] overflow-y-auto py-1">

                            {/* Use Current Location Action - Compact */}
                            <button
                                onClick={() => handleSuggestionClick(currentLocationName)}
                                className="w-full flex items-center gap-2.5 p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                            >
                                <div className="p-1 bg-blue-50 dark:bg-blue-900/10 rounded-full shrink-0">
                                    <FaLocationArrow className="text-blue-600 dark:text-blue-400" size={9} />
                                </div>
                                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">Use current location</span>
                            </button>

                            <div className="h-px bg-slate-50 dark:bg-slate-800/50 mx-2 my-0.5"></div>

                            {/* Suggestions */}
                            {suggestions
                                .filter(loc => {
                                    const query = activeInput === 'pickup' ? pickup : activeInput === 'dropoff' ? dropoff : typeof activeInput === 'number' ? stops[activeInput] : '';
                                    if (!query) return true;
                                    if (query === currentLocationName) return true;
                                    return loc.toLowerCase().includes(query.toLowerCase());
                                })
                                .map((loc, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSuggestionClick(loc)}
                                        className="w-full flex items-center gap-2.5 p-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                                    >
                                        <div className="shrink-0 text-slate-300 group-hover:text-slate-500 transition-colors">
                                            <FaMapMarkerAlt size={10} />
                                        </div>
                                        <div className="w-full min-w-0">
                                            <div className="text-[11px] font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white leading-tight truncate">{loc.split(',')[0]}</div>
                                            <div className="text-[9px] text-slate-400 leading-tight mt-0.5 truncate opacity-80">{loc.split(',').slice(1).join(',')}</div>
                                        </div>
                                    </button>
                                ))}

                            {suggestions.filter(loc => {
                                const query = activeInput === 'pickup' ? pickup : activeInput === 'dropoff' ? dropoff : typeof activeInput === 'number' ? stops[activeInput] : '';
                                return !query || loc.toLowerCase().includes(query.toLowerCase());
                            }).length === 0 && (
                                    <div className="p-3 text-center text-[10px] text-slate-400 font-normal">
                                        No matching locations
                                    </div>
                                )}
                        </div>
                    )}
                </div>

                {/* Schedule Time Input */}
                {isScheduled && (
                    <div className="mb-3 px-1 animate-in fade-in slide-in-from-top-1">
                        <label className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-1 block pl-1">Pick Date & Time</label>
                        <input
                            type="datetime-local"
                            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-md p-1.5 text-xs text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500/50"
                            value={scheduleTime}
                            onChange={(e) => setScheduleTime(e.target.value)}
                        />
                    </div>
                )}

                {/* 2. Config Dropdowns Row - Minimal Border Style */}
                <div className="flex items-center gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
                    {/* Vehicle Type */}
                    <div className="relative shrink-0">
                        <select
                            className="w-24 h-7 appearance-none bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-slate-300 rounded-md pl-2 pr-5 text-[10px] font-medium text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer transition-all"
                            value={vehicleType}
                            onChange={(e) => setVehicleType(e.target.value)}
                        >
                            <option value="mini">Mini</option>
                            <option value="sedan">Sedan</option>
                            <option value="bike">Bike</option>
                            <option value="auto">Auto</option>
                        </select>
                        <FaChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>

                    {/* Saved Vehicle */}
                    <div className="relative shrink-0">
                        <select
                            className="w-28 h-7 appearance-none bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-slate-300 rounded-md pl-2 pr-5 text-[10px] font-medium text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer transition-all"
                            value={savedVehicle}
                            onChange={(e) => setSavedVehicle(e.target.value)}
                        >
                            <option value="">Saved Vehicles</option>
                            <option value="bike1">My Bike (TS09..)</option>
                            <option value="car1">Honda City</option>
                        </select>
                        <FaChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>

                    {/* Driver Type */}
                    <div className="relative shrink-0">
                        <select
                            className="w-24 h-7 appearance-none bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-slate-300 rounded-md pl-2 pr-5 text-[10px] font-medium text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer transition-all"
                            value={driverType}
                            onChange={(e) => setDriverType(e.target.value)}
                        >
                            <option value="standard">Standard</option>
                            <option value="premium">Top Rated</option>
                            <option value="plus">Pro</option>
                        </select>
                        <FaChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>
                </div>

                <div className="mt-auto">
                    {/* Recent & Saved Locations - Minimalist List */}
                    {!showSuggestions && (
                        <div className="grid grid-cols-2 gap-3 mb-4 animate-in fade-in slide-in-from-bottom-2">
                            {/* Left Column: Recent Locations */}
                            <div className="space-y-1.5">
                                <h3 className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1 mb-1.5">
                                    <FaHistory size={8} /> Recent
                                </h3>
                                <div className="space-y-1">
                                    {[
                                        { name: "Inorbit Mall", addr: "Madhapur" },
                                        { name: "Apollo Hospital", addr: "Film Nagar" },
                                        { name: "Ikea Store", addr: "Raidurg" }
                                    ].map((loc, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setDropoff(loc.name)}
                                            className="w-full h-9 flex items-center gap-2 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors text-left group border border-transparent hover:border-slate-100 dark:hover:border-slate-700"
                                        >
                                            <div className="w-5 flex justify-center text-slate-300 group-hover:text-slate-500 transition-colors">
                                                <FaClock size={10} />
                                            </div>
                                            <div className="overflow-hidden flex-1 min-w-0">
                                                <div className="text-[10px] font-medium text-slate-700 dark:text-slate-300 truncate group-hover:text-slate-900">{loc.name}</div>
                                                <div className="text-[9px] text-slate-400 truncate opacity-80">{loc.addr}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Right Column: Saved Places */}
                            <div className="space-y-1.5">
                                <h3 className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1 mb-1.5">
                                    <FaHeart size={8} /> Saved
                                </h3>
                                <div className="space-y-1">
                                    {[
                                        { name: "Home", icon: <FaHome size={10} />, desc: "Jubilee Hills" },
                                        { name: "Office", icon: <FaBriefcase size={10} />, desc: "Hitech City" },
                                        { name: "Gym", icon: <FaDumbbell size={10} />, desc: "Gachibowli" }
                                    ].map((place, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setDropoff(place.name)}
                                            className="w-full h-9 flex items-center gap-2 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors text-left group border border-transparent hover:border-slate-100 dark:hover:border-slate-700"
                                        >
                                            <span className="w-5 flex justify-center text-slate-300 group-hover:text-slate-500 transition-colors">{place.icon}</span>
                                            <div className="overflow-hidden flex-1 min-w-0">
                                                <div className="text-[10px] font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900">{place.name}</div>
                                                <div className="text-[9px] text-slate-400 truncate opacity-80">{place.desc}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Estimated Route Info - Phase 1 Specific */}
                    {estimate && (
                        <div className="flex items-center gap-3 px-1 mb-4 animate-in fade-in slide-in-from-left-4">
                            <div className="flex items-center gap-1.5 bg-blue-50/50 dark:bg-blue-900/10 px-2 py-1 rounded-md border border-blue-100/50 dark:border-blue-800/50">
                                <FaExchangeAlt className="text-blue-500" size={8} />
                                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-400">{estimate.distance}</span>
                            </div>
                            <div className="flex items-center gap-1.5 bg-emerald-50/50 dark:bg-emerald-900/10 px-2 py-1 rounded-md border border-emerald-100/50 dark:border-emerald-800/50">
                                <FaClock className="text-emerald-500" size={8} />
                                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">{estimate.duration}</span>
                            </div>
                        </div>
                    )}

                    {/* Final CTA - Compact */}
                    <button
                        onClick={handleSearchClick}
                        className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!pickup || !dropoff}
                    >
                        Find Drivers
                    </button>
                </div>
            </div>
        );
    }

    // --- PHASE 2: CONFIRMATION (Pricing & Finalize) ---
    if (phase === 'confirm') {
        const rideOptions = fares.length > 0 ? fares : [
            { id: 'basic', name: 'Basic', desc: 'Cheapest, slower', price: '₹140', time: '15 min', icon: <FaCar className="text-[10px]" /> },
            { id: 'standard', name: 'Standard', desc: 'Balanced', price: '₹200', time: '10 min', icon: <FaCar className="text-[10px]" /> },
            { id: 'priority', name: 'Priority', desc: 'Faster assignment', price: '₹250', time: '5 min', icon: <FaClock className="text-[10px]" /> },
            { id: 'premium', name: 'Premium', desc: 'Long distance / night', price: '₹350', time: '8 min', icon: <FaStar className="text-[10px]" /> },
        ];

        // Helper to get matching icon if backend doesn't provide it
        const getIconForRide = (id: string | undefined) => {
            if (!id) return <FaCar className="text-[10px]" />;
            if (id === 'priority') return <FaClock className="text-[10px]" />;
            if (id === 'premium') return <FaStar className="text-[10px]" />;
            if (id.includes('bike')) return <FaMotorcycle className="text-[10px]" />;
            return <FaCar className="text-[10px]" />;
        };

        // Ensure vehicleType matches one of the options
        const selectedRideId = rideOptions.find(r => r.id === vehicleType) ? vehicleType : (rideOptions[1]?.id || 'standard');

        return (
            <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">

                {/* Minimal Header */}
                <div className="mb-3">
                    <h2 className="text-base font-semibold text-slate-800 dark:text-white leading-tight">Confirm your booking</h2>
                    <p className="text-[10px] text-slate-400">
                        {estimate ? `${estimate.distance} trip • ${estimate.duration}` : 'Choose a vehicle to continue'}
                    </p>
                </div>

                {/* Vertical Ride List - Compact & Scrollable */}
                <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 mb-3 pr-1">
                    {rideOptions.map((ride, index) => {
                        const isSelected = selectedRideId === ride.id;
                        const displayPrice = typeof ride.price === 'number' ? `₹${ride.price}` : ride.price;
                        return (
                            <button
                                key={ride.id || index}
                                onClick={() => setVehicleType(ride.id || '')}
                                className={`w-full flex items-center justify-between p-2.5 rounded-lg border transition-all duration-200 group
                                    ${isSelected
                                        ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-500 shadow-sm ring-1 ring-blue-500/20'
                                        : 'bg-white dark:bg-slate-800/40 border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-slate-600'
                                    }
                                `}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors
                                        ${isSelected ? 'bg-blue-100 dark:bg-blue-800/30 text-blue-600 dark:text-blue-400' : 'bg-slate-50 dark:bg-slate-700'}
                                    `}>
                                        {ride.icon || getIconForRide(ride.id)}
                                    </div>
                                    <div className="text-left">
                                        <div className={`text-xs font-semibold ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200'}`}>
                                            {ride.name}
                                        </div>
                                        <div className="text-[9px] text-slate-400 font-medium flex items-center gap-1.5">
                                            <span>{ride.desc || ((ride.id || '').includes('bike') ? 'Two Wheeler' : 'Four Wheeler')}</span>
                                            <span className="w-0.5 h-0.5 rounded-full bg-slate-300"></span>
                                            <span>{ride.time}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`text-sm font-bold ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                    {displayPrice}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Compact Route Summary */}
                <div className="bg-slate-50 dark:bg-slate-800/30 rounded-lg p-3 border border-slate-100 dark:border-slate-800/50 mb-4">
                    <div className="flex items-start gap-2.5 mb-2 relative">
                        {/* Connecting Line */}
                        <div className="absolute left-[3.5px] top-2 bottom-2 w-[1px] bg-slate-200 dark:bg-slate-700"></div>

                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-1 shrink-0 z-10 ring-2 ring-white dark:ring-slate-900"></div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-medium text-slate-500 uppercase leading-none mb-0.5">Pickup</p>
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                                {typeof pickup === 'object' ? (pickup as any).name : pickup}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-red-500 mt-1 shrink-0 z-10 ring-2 ring-white dark:ring-slate-900"></div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-medium text-slate-500 uppercase leading-none mb-0.5">Dropoff</p>
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                                {typeof dropoff === 'object' ? (dropoff as any).name : dropoff}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto space-y-2">
                    <button
                        onClick={() => {
                            const selectedRide = rideOptions.find(r => r.id === selectedRideId);
                            onFindDrivers({
                                pickup,
                                dropoff,
                                vehicleType: selectedRideId,
                                scheduled: isScheduled ? scheduleTime : null,
                                fare: typeof selectedRide?.price === 'number' ? selectedRide.price : parseFloat((selectedRide?.price || '0').toString().replace(/[^0-9.]/g, '')),
                                distance: estimate?.rawDistance,
                                duration: estimate?.rawDuration
                            });
                        }}
                        className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                    >
                        Confirm Booking
                    </button>
                    <button
                        onClick={() => setPhase('search')}
                        className="w-full py-2 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                    >
                        Edit locations
                    </button>
                </div>
            </div>
        );
    }

    return null;
}

/**
 * DesktopSearching
 * Circular progress-based driver search with incentive options
 */
export const DesktopSearching = ({ onCancel, initialFare = 0 }: { onCancel: () => void; initialFare?: number }) => {
    const [progress, setProgress] = useState(0);
    const [selectedIncentive, setSelectedIncentive] = useState<number | null>(null);
    const [appliedIncentive, setAppliedIncentive] = useState<number>(0);
    const [searchState, setSearchState] = useState<'searching' | 'timeout'>('searching');
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number>(Date.now());

    const SEARCH_DURATION = 120000; // 2 minutes in milliseconds

    useEffect(() => {
        // Reset on mount
        startTimeRef.current = Date.now();
        setProgress(0);
        setSearchState('searching');

        // Progress animation
        timerRef.current = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;
            const newProgress = Math.min((elapsed / SEARCH_DURATION) * 100, 100);
            setProgress(newProgress);

            if (newProgress >= 100) {
                setSearchState('timeout');
                if (timerRef.current) clearInterval(timerRef.current);
            }
        }, 100); // Update every 100ms for smooth animation

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const handleRetry = () => {
        startTimeRef.current = Date.now();
        setProgress(0);
        setSearchState('searching');
        setSelectedIncentive(null);
        setAppliedIncentive(0);

        timerRef.current = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;
            const newProgress = Math.min((elapsed / SEARCH_DURATION) * 100, 100);
            setProgress(newProgress);

            if (newProgress >= 100) {
                setSearchState('timeout');
                if (timerRef.current) clearInterval(timerRef.current);
            }
        }, 100);
    };

    const handleIncentiveSelect = (amount: number) => {
        setSelectedIncentive(amount);
    };

    const handleApplyIncentive = () => {
        if (selectedIncentive !== null) {
            setAppliedIncentive(selectedIncentive);
            // TODO: Send incentive update to backend
            console.log('Incentive applied:', selectedIncentive);
        }
    };

    const incentiveOptions = [10, 20, 30, 50];
    const totalFare = initialFare + appliedIncentive;

    // Circular progress stroke calculation
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    if (searchState === 'timeout') {
        return (
            <div className="flex flex-col h-full animate-in fade-in duration-500">
                <div className="flex-1 flex flex-col items-center justify-center -mt-8">
                    {/* No Drivers Icon */}
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                        <FaCar className="text-slate-400 dark:text-slate-500 text-2xl" />
                    </div>

                    <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 tracking-tight">
                        No drivers available right now
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1">Please try again or rebook</p>
                </div>

                {/* Actions */}
                <div className="mt-auto space-y-2 pb-2">
                    <button
                        onClick={handleRetry}
                        className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                    >
                        Retry / Rebook
                    </button>
                    <button
                        onClick={onCancel}
                        className="w-full py-2 text-xs font-medium text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full animate-in fade-in duration-500 px-2 py-4">
            <div className="flex-1 flex flex-col items-center justify-start overflow-y-auto">
                {/* Circular Progress Loader - Smaller */}
                <div className="relative w-24 h-24 flex items-center justify-center mb-4 flex-shrink-0">
                    {/* Background Circle */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
                        <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            fill="none"
                            className="text-slate-100 dark:text-slate-800"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="text-blue-500 dark:text-blue-400 transition-all duration-100 ease-linear"
                        />
                    </svg>

                    {/* Center Icon */}
                    <div className="relative z-10 flex flex-col items-center">
                        <FaCar className="text-blue-600 dark:text-blue-400 text-lg" />
                    </div>
                </div>

                <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-200 tracking-tight mb-0.5">
                    Finding nearby drivers...
                </h3>
                <p className="text-[9px] text-slate-400 mb-3">Searching within your area</p>

                {/* Fare Display - Compact */}
                {initialFare > 0 && (
                    <div className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-lg px-3 py-2 border border-slate-100 dark:border-slate-700/50 mb-3">
                        <div className="flex items-center justify-between gap-4 text-[9px]">
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500 dark:text-slate-400">Initial:</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-200">₹{initialFare}</span>
                                {appliedIncentive > 0 && (
                                    <>
                                        <span className="text-slate-300 dark:text-slate-600">+</span>
                                        <span className="text-slate-500 dark:text-slate-400">Extra:</span>
                                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">+₹{appliedIncentive}</span>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-1 text-[10px]">
                                <span className="text-slate-500 dark:text-slate-400">Total:</span>
                                <span className="font-bold text-slate-900 dark:text-white">₹{totalFare}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Incentive Section - Compact */}
                <div className="w-full">
                    <div className="flex items-center justify-between mb-1.5">
                        <p className="text-[9px] text-slate-500 dark:text-slate-400">
                            Add extra amount to get drivers faster
                        </p>
                        <span className="text-[8px] text-slate-400 dark:text-slate-500 uppercase tracking-wide">Optional</span>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5 mb-2">
                        {incentiveOptions.map((amount) => (
                            <button
                                key={amount}
                                onClick={() => handleIncentiveSelect(amount)}
                                className={`py-1.5 px-2 rounded-md text-[10px] font-medium transition-all ${selectedIncentive === amount
                                    ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 text-blue-600 dark:text-blue-400'
                                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-300 dark:hover:border-blue-600'
                                    }`}
                            >
                                +₹{amount}
                            </button>
                        ))}
                    </div>

                    {/* Add Extra Button - Compact */}
                    {selectedIncentive !== null && selectedIncentive !== appliedIncentive && (
                        <button
                            onClick={handleApplyIncentive}
                            className="w-full bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-1.5 rounded-md font-medium text-[10px] shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                        >
                            Add Extra ₹{selectedIncentive}
                        </button>
                    )}

                    {/* Applied Confirmation - Compact */}
                    {appliedIncentive > 0 && selectedIncentive === appliedIncentive && (
                        <div className="flex items-center justify-center gap-1 py-1.5 text-[9px] text-emerald-600 dark:text-emerald-400">
                            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">Extra ₹{appliedIncentive} added</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Cancel Action - Fixed at bottom */}
            <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                    onClick={onCancel}
                    className="w-full py-2 text-[10px] font-medium text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
                >
                    Cancel Request
                </button>
            </div>
        </div>
    );
}

/**
 * DesktopDriverMatched
 * Shows driver info in the panel
 */
export const DesktopDriverMatched = ({ driver, onCall, onMessage, onCancel }: any) => {
    // Generate mocked OTP if not provided
    const otp = "4821";

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">

            {/* Header: Status */}
            <div className="mb-4">
                <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Driver Arriving</h2>
                <p className="text-[10px] text-green-600 font-medium">Arriving in 5 mins</p>
            </div>

            {/* Main Driver Card */}
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-xl p-4 shadow-sm mb-4">
                <div className="flex items-center gap-4">
                    {/* Driver Image */}
                    <div className="relative shrink-0">
                        <img
                            src={driver.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                            className="w-12 h-12 rounded-full object-cover border border-slate-100 dark:border-slate-600 shadow-sm"
                            alt="Driver"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm border border-slate-50 dark:border-slate-600">
                            {driver.rating} <FaStar className="text-yellow-400 text-[8px]" />
                        </div>
                    </div>

                    {/* Driver Details */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{driver.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-medium">
                                {driver.carModel}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                                {driver.plateNumber}
                            </span>
                        </div>
                    </div>

                    {/* Minimal OTP Box */}
                    <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg h-12 w-14 shadow-sm">
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-0.5">OTP</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white leading-none tracking-widest">{otp}</span>
                    </div>
                </div>
            </div>

            {/* Actions Grid */}
            <div className="grid grid-cols-4 gap-2">
                <button
                    onClick={onMessage}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaCommentAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Message</span>
                </button>

                <button
                    onClick={onCall}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaPhoneAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Call</span>
                </button>

                <button
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaShieldAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Help</span>
                </button>

                <button
                    onClick={onCancel}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaTimes size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-red-500">Cancel</span>
                </button>
            </div>
        </div>
    );
}

/**
 * DesktopDriverArrived
 * OTP Focused Screen
 */
export const DesktopDriverArrived = ({ onCall, onMessage, onCancel, otp = "4 8 2 1" }: any) => {
    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Minimal Header */}
            <div className="mb-8 text-center mt-4">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Your driver has arrived</h2>
                <p className="text-xs text-slate-500">Please meet at the pickup point</p>
            </div>

            {/* OTP Focus */}
            <div className="flex-1 flex flex-col items-center justify-start py-4">
                <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 mb-4 shadow-sm w-full max-w-[240px] flex flex-col items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Share OTP</span>
                    <div className="text-4xl font-bold text-slate-900 dark:text-white tracking-[0.2em]">{otp}</div>
                </div>
                <p className="text-xs text-slate-400 animate-pulse">Share this code with your driver to start</p>
            </div>

            {/* Action Row */}
            <div className="mt-auto grid grid-cols-4 gap-2">
                <button
                    onClick={onCall}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-green-50 dark:hover:bg-green-900/10 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaPhoneAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Call</span>
                </button>

                <button
                    onClick={onMessage}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaCommentAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Message</span>
                </button>

                <button
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaShieldAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Help</span>
                </button>

                <button
                    onClick={onCancel}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaTimes size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-red-500">Cancel</span>
                </button>
            </div>
        </div>
    );
}

/**
 * DesktopRideInProgress
 * Screen during the trip
 */
export const DesktopRideInProgress = ({ driver, onCall, onMessage, onHelp, dropoff = "Destination" }: any) => {
    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header: Status */}
            <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Ride in Progress</h2>
                </div>
                <p className="text-[10px] text-slate-500 font-medium truncate">Heading to {dropoff}</p>
            </div>

            {/* Main Driver Card (No OTP) */}
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-xl p-4 shadow-sm mb-4">
                <div className="flex items-center gap-4">
                    {/* Driver Image */}
                    <div className="relative shrink-0">
                        <img
                            src={driver.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                            className="w-12 h-12 rounded-full object-cover border border-slate-100 dark:border-slate-600 shadow-sm"
                            alt="Driver"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm border border-slate-50 dark:border-slate-600">
                            {driver.rating} <FaStar className="text-yellow-400 text-[8px]" />
                        </div>
                    </div>

                    {/* Driver Details */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{driver.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-medium">
                                {driver.carModel}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                                {driver.plateNumber}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ETA / Route Info Minimal */}
            <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="absolute w-full h-full transform -rotate-90">
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            className="text-slate-100 dark:text-slate-800"
                        />
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            strokeDasharray="351.86"
                            strokeDashoffset="100"
                            className="text-blue-500 animate-[spin_3s_linear_infinite]"
                        />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-xl font-bold text-slate-900 dark:text-white">12</span>
                        <span className="text-[9px] text-slate-400 font-bold uppercase">mins</span>
                    </div>
                </div>
            </div>

            {/* Action Grid (3 cols) */}
            <div className="mt-auto grid grid-cols-3 gap-3">
                <button
                    onClick={onCall}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-green-50 dark:hover:bg-green-900/10 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaPhoneAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Call</span>
                </button>

                <button
                    onClick={onMessage}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaCommentAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Message</span>
                </button>

                <button
                    onClick={onHelp}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaShieldAlt size={10} />
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Help</span>
                </button>
            </div>
        </div>
    );
}

/**
 * DesktopPayment
 * Payment & Summary Screen
 */
export const DesktopPayment = ({ amount = "₹245", onPay }: { amount: string, onPay: (method: string) => void }) => {
    const [method, setMethod] = React.useState('upi');

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header */}
            <div className="mb-6 text-center mt-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <FaMapMarkerAlt size={20} />
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-1">You've arrived</h2>
                <p className="text-xs text-slate-500">Payment pending</p>
            </div>

            {/* Amount */}
            <div className="text-center mb-8">
                <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{amount}</div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Total Amount</p>
            </div>

            {/* Payment Methods */}
            <div className="space-y-2 mb-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 mb-2">Select Payment Method</p>

                <button
                    onClick={() => setMethod('upi')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${method === 'upi' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 ring-1 ring-blue-500/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-blue-300'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center text-blue-600 shadow-sm border border-slate-100 dark:border-slate-600">
                            <FaCreditCard size={12} />
                        </div>
                        <div className="text-left">
                            <h4 className="text-xs font-bold text-slate-800 dark:text-white">UPI</h4>
                            <p className="text-[9px] text-slate-500">GPay, PhonePe, Paytm</p>
                        </div>
                    </div>
                    {method === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                </button>

                <button
                    onClick={() => setMethod('cash')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${method === 'cash' ? 'bg-green-50 dark:bg-green-900/20 border-green-500 ring-1 ring-green-500/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-green-300'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center text-green-600 shadow-sm border border-slate-100 dark:border-slate-600">
                            <span className="text-[10px] font-bold">₹</span>
                        </div>
                        <div className="text-left">
                            <h4 className="text-xs font-bold text-slate-800 dark:text-white">Cash</h4>
                            <p className="text-[9px] text-slate-500">Pay directly to driver</p>
                        </div>
                    </div>
                    {method === 'cash' && <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>}
                </button>
            </div>

            {/* Pay Button */}
            <div className="mt-auto">
                <button
                    onClick={() => onPay(method)}
                    className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                    Pay Driver {amount}
                </button>
            </div>
        </div>
    );
}

/**
 * DesktopPaymentWaiting
 * Waiting for driver to confirm payment
 */
export const DesktopPaymentWaiting = () => {
    return (
        <div className="flex flex-col h-full items-center justify-center animate-in fade-in duration-500">
            <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-slate-100 dark:border-slate-800 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-white mb-1">Waiting for driver confirmation</h3>
            <p className="text-[10px] text-slate-400">Please wait while driver confirms the payment</p>
        </div>
    );
}

/**
 * DesktopRating
 * Rating & Feedback Screen
 */
export const DesktopRating = ({ onSubmit }: { onSubmit: (rating: number, feedback?: string) => void }) => {
    const [rating, setRating] = React.useState(0);
    const [feedback, setFeedback] = React.useState('');

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">

            {/* Header */}
            <div className="mb-8 text-center mt-6">
                <div className="flex justify-center mb-3">
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-16 h-16 rounded-full border-4 border-white dark:border-slate-800 shadow-md" />
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Rate your experience</h2>
                <p className="text-xs text-slate-500">How was your ride with Raju?</p>
            </div>

            {/* Star Sector */}
            <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => setRating(star)}
                        className={`text-3xl transition-all hover:scale-110 active:scale-95 ${rating >= star ? 'text-yellow-400' : 'text-slate-200 dark:text-slate-700'}`}
                    >
                        <FaStar />
                    </button>
                ))}
            </div>

            {/* Feedback Textarea */}
            <div className="mb-4">
                <textarea
                    placeholder="Write your feedback (Optional)"
                    className="w-full h-24 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500/50 resize-none transition-all placeholder:text-slate-400"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                ></textarea>
            </div>

            {/* Submit Button */}
            <div className="mt-auto">
                <button
                    onClick={() => onSubmit(rating, feedback)}
                    disabled={rating === 0}
                    className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                    Submit & Finish
                </button>
            </div>
        </div>
    );
}
