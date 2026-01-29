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
