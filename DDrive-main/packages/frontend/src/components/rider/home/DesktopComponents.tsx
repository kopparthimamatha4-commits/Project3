import React, { useState, useEffect } from 'react';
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
}

export const DesktopBookingFlow: React.FC<DesktopBookingFlowProps> = ({
    onFindDrivers,
    destFromParent,
    currentLocationName = "Current Location"
}) => {
    // Phase 1: Search & Config
    // Phase 2: Confirmation
    const [phase, setPhase] = useState<'search' | 'confirm'>('search');

    // Inputs
    const [pickup, setPickup] = useState(currentLocationName);
    const [dropoff, setDropoff] = useState('');
    const [stops, setStops] = useState<string[]>([]);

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
            <div className="flex flex-col h-full font-sans text-slate-900 dark:text-slate-100">

                {/* Header Row: Title & For Me Action */}
                <div className="flex items-end justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Where to?</h1>
                        <p className="text-slate-500 mb-0 text-xs font-medium">Request a ride, hop in, and go.</p>
                    </div>

                    <div className="relative mb-1">
                        <select
                            className="appearance-none bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg py-1.5 pl-3 pr-8 text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer transition-colors border border-transparent hover:border-slate-300 dark:hover:border-slate-600"
                            value={beneficiary}
                            onChange={(e) => setBeneficiary(e.target.value)}
                        >
                            <option value="me">For Me</option>
                            <option value="other">Someone Else</option>
                        </select>
                        <FaChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 pointer-events-none" />
                    </div>
                </div>

                {/* WRAPPER: Input Box + Absolute Suggestions Dropdown */}
                <div className="relative z-[50] mb-6">

                    {/* 1. Compact Location Input Box */}
                    <div className="bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:border-blue-900/50 dark:hover:border-blue-400/50 focus-within:border-blue-900 dark:focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-900/20 transition-all duration-300 group shadow-sm overflow-hidden text-sm pr-14 relative z-10">

                        {/* Pickup Row */}
                        <div className="flex items-center gap-3 p-3 border-b border-slate-200 dark:border-slate-700 relative bg-white/50 dark:bg-transparent">
                            <FaDotCircle className="text-blue-600 shrink-0" size={14} />
                            <input
                                className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white font-bold placeholder:text-slate-400 py-1 min-w-0"
                                placeholder="Pickup Location"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                onFocus={() => { setActiveInput('pickup'); setShowSuggestions(true); }}
                            />

                            {/* Schedule Button (Pickup Right) */}
                            <button
                                onClick={() => setIsScheduled(!isScheduled)}
                                className={`p-2 rounded-lg transition-all shrink-0 ${isScheduled ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'}`}
                                title="Schedule Ride"
                            >
                                <FaCalendarAlt size={14} />
                            </button>
                        </div>

                        {/* Stops */}
                        {stops.map((stop, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 border-b border-slate-200 dark:border-slate-700 animate-in fade-in slide-in-from-top-1 bg-white/50 dark:bg-transparent">
                                <div className="w-3.5 flex justify-center"><FaDotCircle className="text-orange-400 shrink-0" size={10} /></div>
                                <input
                                    className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white font-bold placeholder:text-slate-400 py-1"
                                    placeholder="Add stop"
                                    value={stop}
                                    onChange={(e) => updateStop(index, e.target.value)}
                                    onFocus={() => { setActiveInput(index); setShowSuggestions(true); }}
                                    autoFocus
                                />
                                <button onClick={() => removeStop(index)} className="text-slate-400 hover:text-red-500 transition-colors p-1">
                                    <FaTimes size={12} />
                                </button>
                            </div>
                        ))}

                        {/* Dropoff Row */}
                        <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-transparent">
                            <FaMapMarkerAlt className="text-red-500 shrink-0" size={14} />
                            <input
                                className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white font-bold placeholder:text-slate-400 py-1 min-w-0"
                                placeholder="Dropoff Location"
                                value={dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                                onFocus={() => { setActiveInput('dropoff'); setShowSuggestions(true); }}
                            />

                            {/* Add Stop Button (Dropoff Right) */}
                            <button
                                onClick={addStop}
                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all shrink-0"
                                title="Add Stop"
                            >
                                <FaPlus size={14} />
                            </button>
                        </div>

                        {/* Swap Button (Absolute Positioned Right Centered) */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 z-30">
                            <button
                                onClick={swapLocations}
                                className="w-8 h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm active:scale-95 transform rotate-90"
                                title="Swap Locations"
                            >
                                <FaExchangeAlt size={12} />
                            </button>
                        </div>
                    </div>

                    {/* Suggestions List (Absolute Overlay) - Minimalist Redesign */}
                    {showSuggestions && (
                        <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white dark:bg-slate-900 rounded-lg shadow-xl ring-1 ring-black/5 dark:ring-white/10 overflow-hidden z-[1000] max-h-[300px] overflow-y-auto py-1">

                            {/* Use Current Location Action - Compact */}
                            <button
                                onClick={() => handleSuggestionClick(currentLocationName)}
                                className="w-full flex items-center gap-3 p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                            >
                                <div className="p-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-full shrink-0">
                                    <FaLocationArrow className="text-blue-600 dark:text-blue-400" size={10} />
                                </div>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">Use current location</span>
                            </button>

                            {/* Separator */}
                            <div className="h-px bg-slate-100 dark:bg-slate-800 mx-3 my-1"></div>

                            {/* Filtered Suggestions List - Alphabetical */}
                            {suggestions
                                .filter(loc => {
                                    // Simple client-side search filtering
                                    const query = activeInput === 'pickup' ? pickup : activeInput === 'dropoff' ? dropoff : typeof activeInput === 'number' ? stops[activeInput] : '';
                                    if (!query) return true; // Show all if empty
                                    if (query === currentLocationName) return true;
                                    return loc.toLowerCase().includes(query.toLowerCase());
                                })
                                .map((loc, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSuggestionClick(loc)}
                                        className="w-full flex items-center gap-3 p-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                                    >
                                        <div className="shrink-0 text-slate-300 group-hover:text-slate-500 dark:group-hover:text-slate-400 transition-colors">
                                            <FaMapMarkerAlt size={12} />
                                        </div>
                                        <div className="w-full">
                                            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white leading-tight">{loc.split(',')[0]}</div>
                                            <div className="text-[10px] text-slate-400 leading-tight mt-0.5">{loc.split(',').slice(1).join(',')}</div>
                                        </div>
                                    </button>
                                ))}

                            {/* Empty State if no matches */}
                            {suggestions.filter(loc => {
                                const query = activeInput === 'pickup' ? pickup : activeInput === 'dropoff' ? dropoff : typeof activeInput === 'number' ? stops[activeInput] : '';
                                return !query || loc.toLowerCase().includes(query.toLowerCase());
                            }).length === 0 && (
                                    <div className="p-4 text-center text-[10px] text-slate-400 font-medium">
                                        No matching locations found
                                    </div>
                                )}

                        </div>
                    )}
                </div>

                {/* Schedule Time Input (Conditionally visible) */}
                {isScheduled && (
                    <div className="mb-3 px-2 animate-in fade-in slide-in-from-top-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">Pick Date & Time</label>
                        <input
                            type="datetime-local"
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-500"
                            value={scheduleTime}
                            onChange={(e) => setScheduleTime(e.target.value)}
                        />
                    </div>
                )}

                {/* 2. Config Dropdowns Row - Minimal Border Style */}
                <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar pb-1">
                    {/* Vehicle Type */}
                    <div className="relative shrink-0">
                        <select
                            className="w-28 h-8 appearance-none bg-white/60 hover:bg-white dark:bg-slate-800/60 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-800 dark:hover:border-blue-400 rounded-lg pl-2 pr-6 text-[10px] font-bold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer transition-all"
                            value={vehicleType}
                            onChange={(e) => setVehicleType(e.target.value)}
                        >
                            <option value="mini">Mini</option>
                            <option value="sedan">Sedan</option>
                            <option value="bike">Bike</option>
                            <option value="auto">Auto</option>
                        </select>
                        <FaChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>

                    {/* Saved Vehicle (User Profile Vehicles) */}
                    <div className="relative shrink-0">
                        <select
                            className="w-28 h-8 appearance-none bg-white/60 hover:bg-white dark:bg-slate-800/60 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-800 dark:hover:border-blue-400 rounded-lg pl-2 pr-6 text-[10px] font-bold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer transition-all"
                            value={savedVehicle}
                            onChange={(e) => setSavedVehicle(e.target.value)}
                        >
                            <option value="">Saved Vehicles</option>
                            <option value="bike1">My Bike (TS09..)</option>
                            <option value="car1">Honda City</option>
                        </select>
                        <FaChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>

                    {/* Driver Type */}
                    <div className="relative shrink-0">
                        <select
                            className="w-28 h-8 appearance-none bg-white/60 hover:bg-white dark:bg-slate-800/60 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-800 dark:hover:border-blue-400 rounded-lg pl-2 pr-6 text-[10px] font-bold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer transition-all"
                            value={driverType}
                            onChange={(e) => setDriverType(e.target.value)}
                        >
                            <option value="standard">Standard Driver</option>
                            <option value="premium">Top Rated (4.8+)</option>
                            <option value="plus">Pro Driver</option>
                        </select>
                        <FaChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 pointer-events-none" />
                    </div>
                </div>

                <div className="mt-auto">
                    {/* Recent & Saved Locations Section (2-Column Layout) */}
                    {!showSuggestions && (
                        <div className="grid grid-cols-2 gap-4 mb-6 animate-in fade-in slide-in-from-bottom-2">
                            {/* Left Column: Recent Locations */}
                            <div className="space-y-2">
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-2">
                                    <FaHistory size={10} /> Recent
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
                                            className="w-full h-12 flex items-center gap-3 p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-colors text-left group border border-transparent hover:border-blue-100 dark:hover:border-blue-800/30"
                                        >
                                            <div className="w-6 flex justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                                                <FaClock size={12} />
                                            </div>
                                            <div className="overflow-hidden flex-1">
                                                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate group-hover:text-blue-700 dark:group-hover:text-blue-300">{loc.name}</div>
                                                <div className="text-[9px] text-slate-400 truncate">{loc.addr}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Right Column: Saved Places */}
                            <div className="space-y-2">
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-2">
                                    <FaHeart size={10} /> Saved
                                </h3>
                                <div className="space-y-1">
                                    {[
                                        { name: "Home", icon: <FaHome size={12} />, desc: "Jubilee Hills" },
                                        { name: "Office", icon: <FaBriefcase size={12} />, desc: "Hitech City" },
                                        { name: "Gym", icon: <FaDumbbell size={12} />, desc: "Gachibowli" }
                                    ].map((place, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setDropoff(place.name)}
                                            className="w-full h-12 flex items-center gap-3 p-2 bg-white/40 dark:bg-slate-800/40 border border-transparent hover:border-blue-100 dark:hover:border-blue-800/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-left group"
                                        >
                                            <span className="w-6 flex justify-center text-slate-400 group-hover:text-blue-600 transition-colors">{place.icon}</span>
                                            <div className="overflow-hidden flex-1">
                                                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-300">{place.name}</div>
                                                <div className="text-[9px] text-slate-400 truncate">{place.desc}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Confirm Action (CTA) */}
                    <button
                        onClick={handleSearchClick}
                        className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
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
        // Mock data for Phase 2
        const ride = { name: 'Mini', price: '₹240', time: '3 min' };

        return (
            <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-4">
                    <button onClick={() => setPhase('search')} className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <FaChevronDown className="rotate-90" size={14} />
                    </button>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Confirm Ride</h2>
                </div>

                <div className="flex-1 space-y-4">
                    {/* Route Summary */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex gap-4">
                        <div className="flex flex-col items-center pt-1.5 gap-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <div className="w-0.5 h-6 bg-slate-200 dark:bg-slate-600"></div>
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        </div>
                        <div className="flex-1 space-y-3">
                            <div>
                                <div className="text-[10px] uppercase font-bold text-slate-400">Pickup</div>
                                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{pickup}</div>
                            </div>
                            <div>
                                <div className="text-[10px] uppercase font-bold text-slate-400">Dropoff</div>
                                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{dropoff}</div>
                            </div>
                            {isScheduled && scheduleTime && (
                                <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                                    <div className="text-[10px] uppercase font-bold text-blue-500 flex items-center gap-1"><FaCalendarAlt /> Scheduled For</div>
                                    <div className="text-xs font-bold text-slate-900 dark:text-white">{new Date(scheduleTime).toLocaleString()}</div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Ride Preview */}
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-lg">
                                <FaCar />
                            </div>
                            <div>
                                <div className="text-sm font-bold">{vehicleType.charAt(0).toUpperCase() + vehicleType.slice(1)} • <span className="text-slate-500 font-normal">{ride.time}</span></div>
                                <div className="text-[10px] text-slate-500">{driverType === 'premium' ? 'Top Rated Driver' : 'Standard Driver'}</div>
                            </div>
                        </div>
                        <div className="text-lg font-bold">{ride.price}</div>
                    </div>
                </div>

                <button
                    onClick={() => onFindDrivers({ pickup, dropoff, rideType: vehicleType, scheduled: isScheduled ? scheduleTime : null })}
                    className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-xl font-bold text-base shadow-xl transition-all mt-4"
                >
                    Confirm Booking
                </button>
            </div>
        )
    }

    return null;
}

/**
 * DesktopSearching
 * Shows the searching animation in the panel
 */
export const DesktopSearching = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-full animate-ping opacity-75 duration-1000"></div>
                <div className="absolute inset-0 bg-blue-100 dark:bg-blue-800/10 rounded-full animate-ping opacity-50 delay-150 duration-1000"></div>
                <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center relative z-10 shadow-lg border border-blue-100 dark:border-blue-900/30">
                    <FaCar size={28} className="text-blue-600 dark:text-blue-400 animate-bounce" />
                </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Finding nearby drivers</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-[240px] leading-relaxed">
                Connecting you with the best rated drivers in your area...
            </p>
            <div className="mt-8 w-32 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-1/2 rounded-full"></div>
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
        <div className="flex flex-col h-full">

            {/* Header with OTP */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Driver Arriving</h2>
                    <p className="text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-md inline-block mt-1">
                        5 min away
                    </p>
                </div>
                <div className="text-center bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">OTP</div>
                    <div className="text-xl font-bold text-slate-900 dark:text-white leading-none tracking-widest">{otp}</div>
                </div>
            </div>

            {/* Driver Card */}
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5 shadow-sm mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 dark:bg-blue-900/10 rounded-bl-full -mr-4 -mt-4 z-0"></div>

                <div className="flex items-center gap-4 mb-5 relative z-10">
                    <div className="relative">
                        <img src={driver.image || "https://randomuser.me/api/portraits/men/32.jpg"} className="w-16 h-16 rounded-full object-cover border-4 border-slate-50 dark:border-slate-700 shadow-sm" />
                        <div className="absolute -bottom-1 -right-1 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-md">
                            {driver.rating} <FaStar size={8} className="text-yellow-400" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">{driver.name}</h3>
                        <p className="text-sm text-slate-500 font-medium">{driver.carModel}</p>
                        <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded mt-1 inline-block">
                            {driver.plateNumber}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 relative z-10">
                    <button onClick={onCall} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-50 text-green-700 font-bold text-xs border border-green-100 hover:bg-green-100 transition-colors">
                        <FaPhoneAlt size={12} /> Call
                    </button>
                    <button onClick={onMessage} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs border border-blue-100 hover:bg-blue-100 transition-colors">
                        <FaCommentAlt size={12} /> Message
                    </button>
                </div>
            </div>

            {/* Ride Details / Safety */}
            <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                        <FaShieldAlt className="text-blue-600 dark:text-blue-400" size={14} />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Safety Toolkit</h4>
                        <p className="text-xs text-slate-500">Share trip details, SOS, and more</p>
                    </div>
                </div>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                <button onClick={onCancel} className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-red-500 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors font-bold text-sm">
                    <FaTimes /> Cancel Ride
                </button>
            </div>
        </div>
    );
}
