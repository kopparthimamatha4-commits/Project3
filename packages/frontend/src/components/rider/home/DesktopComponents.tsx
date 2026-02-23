import React, { useState, useEffect, useRef } from 'react';
import {
    FaLocationArrow, FaCar, FaMotorcycle, FaChevronDown,
    FaCreditCard, FaStar, FaPhoneAlt, FaCommentAlt,
    FaShieldAlt, FaTimes, FaExchangeAlt, FaHome, FaBriefcase,
    FaInfoCircle, FaClock, FaPlus, FaCalendarAlt, FaUser, FaUserFriends, FaDumbbell, FaPray, FaMapMarkerAlt, FaDotCircle, FaHistory, FaHeart,
    FaBolt, FaMoon, FaMapMarkedAlt
} from 'react-icons/fa';
import { MessageSquare, Send, Mail, Copy } from 'lucide-react';

/**
 * DesktopBookingFlow
 * Redesigned generic Booking Flow
 */

interface DesktopBookingFlowProps {
    /** Main booking function handler */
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
    vehicles?: any[];
    savedPlaces?: any[];
    onServiceChange?: (service: string) => void;
}

/**
 * CompactCustomSelect
 * Premium dropdown with icons and rounded corners
 */
const CompactCustomSelect = ({
    options,
    value,
    onChange,
    placeholder,
    className = "",
    width = "w-36",
    dropdownWidth = "w-36",
    defaultIcon,
    align = "left"
}: {
    options: { value: string, label: string, icon: React.ReactNode }[],
    value: string,
    onChange: (val: string) => void,
    placeholder: string,
    className?: string,
    width?: string,
    dropdownWidth?: string,
    defaultIcon?: React.ReactNode,
    align?: "left" | "right"
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const selectedOption = options.find(o => o.value === value);
    const displayIcon = selectedOption?.icon || defaultIcon;

    const handleToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    return (
        <div className={`relative shrink-0 ${className}`} style={{ zIndex: isOpen ? 99999 : 10 }} ref={containerRef}>
            <button
                type="button"
                className={`${width} h-8 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border ${isOpen ? 'border-blue-500 ring-1 ring-blue-500/10' : 'border-slate-200 dark:border-slate-700/80'} rounded-md pl-2.5 pr-8 text-[10px] font-bold text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer transition-all flex items-center gap-2 relative z-50`}
                onMouseDown={handleToggle}
                onClick={(e) => {
                    e.stopPropagation();
                    if (!isOpen) setIsOpen(true);
                }}
            >
                {displayIcon && (
                    <div className="w-3.5 h-3.5 flex items-center justify-center shrink-0 text-slate-400 dark:text-slate-500 transition-colors">
                        {React.cloneElement(displayIcon as React.ReactElement<any>, { size: 10 })}
                    </div>
                )}
                <span className="truncate flex-1 text-left">{selectedOption?.label || placeholder}</span>
                <FaChevronDown className={`absolute right-2.5 text-[8px] text-slate-400/80 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div
                    className={`absolute top-[calc(100%+4px)] ${align === 'right' ? 'right-0' : 'left-0'} ${dropdownWidth} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200 p-0.5 shadow-none`}
                    style={{ zIndex: 100000 }}
                >
                    <div className="space-y-0">
                        {options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                className={`w-full flex items-center gap-2.5 px-2 py-1.5 text-[10px] font-bold transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-md group ${value === option.value ? 'bg-blue-50/20 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    onChange(option.value);
                                    setIsOpen(false);
                                }}
                            >
                                <div className={`w-4 h-4 flex items-center justify-center shrink-0 transition-all ${value === option.value ? 'text-blue-600' : 'text-slate-400 dark:text-slate-500'}`}>
                                    {React.cloneElement(option.icon as React.ReactElement<any>, { size: 10 })}
                                </div>
                                <span className="flex-1 text-left truncate">{option.label}</span>
                            </button>
                        ))}
                        {options.length === 0 && (
                            <div className="py-3 text-center text-[9px] text-slate-400 font-medium italic">
                                No options available
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export const DesktopBookingFlow: React.FC<DesktopBookingFlowProps> = ({
    onFindDrivers,
    destFromParent,
    currentLocationName = 'Current Location',
    onLocationChange,
    onPhaseChange,
    estimate,
    fares = [],
    vehicles = [],
    savedPlaces = [],
    onServiceChange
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

    // Sync pickup with current location when it's high-precision (not just city)
    useEffect(() => {
        if (currentLocationName && (!pickup || pickup === 'Locating...' || pickup === 'Hyderabad')) {
            setPickup(currentLocationName);
        }
    }, [currentLocationName]);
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
    const [vehicleType, setVehicleType] = useState('standard');
    const [beneficiary, setBeneficiary] = useState('me');
    const [savedVehicle, setSavedVehicle] = useState('');

    useEffect(() => {
        if (vehicles && vehicles.length > 0 && !savedVehicle) {
            const defaultVehicle = vehicles.find(v => v.isDefault);
            if (defaultVehicle) {
                setSavedVehicle(defaultVehicle._id || defaultVehicle.id);
            } else {
                setSavedVehicle(vehicles[0]._id || vehicles[0].id);
            }
        }
    }, [vehicles]);

    const [serviceType, setServiceType] = useState('Instant Driver');
    const [note, setNote] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'cash' | 'upi'>('wallet');
    const [showPaymentSelector, setShowPaymentSelector] = useState(false);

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

    // Combined Suggestions (Saved + Default)
    const suggestions = [
        ...savedPlaces.map(p => p.name || p.address),
        "Apollo Hospital, Jubilee Hills",
        "Inorbit Mall, Madhapur",
        "Raidurg Metro Station",
        "Ikea Hyderabad",
        "Charminar, Old City",
        "Gachibowli Stadium"
    ];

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
            <div className="flex flex-col h-full font-sans text-slate-600 dark:text-slate-300 overflow-visible">

                {/* Header Row: Minimal Title & For Me Action */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-lg font-medium text-slate-800 dark:text-white mb-0 leading-tight">Where to?</h1>
                        <p className="text-slate-400 text-[11px] font-normal">Request a ride currently.</p>
                    </div>

                    <CompactCustomSelect
                        width="w-32"
                        dropdownWidth="w-40"
                        placeholder="Beneficiary"
                        value={beneficiary}
                        defaultIcon={<FaUser />}
                        align="right"
                        onChange={(val) => setBeneficiary(val)}
                        options={[
                            { value: 'me', label: 'For me', icon: <FaUser /> },
                            { value: 'other', label: 'Someone else', icon: <FaUserFriends /> }
                        ]}
                    />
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
                                placeholder="Pickup location"
                                value={typeof pickup === 'object' ? (pickup as any)?.name || '' : pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                onFocus={() => { setActiveInput('pickup'); setShowSuggestions(true); }}
                            />

                            {/* Clear Pickup Text */}
                            {pickup && (
                                <div className="flex items-center shrink-0">
                                    <button
                                        onClick={() => setPickup('')}
                                        className="mr-3 text-slate-300 hover:text-rose-500 transition-colors"
                                        title="Clear Text"
                                    >
                                        <FaTimes size={12} />
                                    </button>
                                    <div className="w-[1px] h-4 bg-slate-100 dark:bg-slate-800 mr-2"></div>
                                </div>
                            )}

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
                                <button
                                    onClick={() => removeStop(index)}
                                    className="mr-2 text-slate-300 hover:text-rose-500 transition-colors shrink-0"
                                    title="Remove Stop"
                                >
                                    <FaTimes size={10} />
                                </button>                            </div>
                        ))}

                        {/* Dropoff Row */}
                        <div className="flex items-center gap-2.5 p-2.5 bg-white dark:bg-transparent">
                            <FaMapMarkerAlt className="text-red-500/80 shrink-0" size={10} />
                            <input
                                className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-200 font-medium placeholder:text-slate-400/80 placeholder:font-normal py-0.5 min-w-0"
                                placeholder="Dropoff location"
                                value={typeof dropoff === 'object' ? (dropoff as any).name : dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                                onFocus={() => { setActiveInput('dropoff'); setShowSuggestions(true); }}
                            />

                            {/* Clear Dropoff Text */}
                            {dropoff && (
                                <div className="flex items-center shrink-0">
                                    <button
                                        onClick={() => setDropoff('')}
                                        className="mr-3 text-slate-300 hover:text-rose-500 transition-colors"
                                        title="Clear Text"
                                    >
                                        <FaTimes size={12} />
                                    </button>
                                    <div className="w-[1px] h-4 bg-slate-100 dark:bg-slate-800 mr-2"></div>
                                </div>
                            )}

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
                                    const query = activeInput === 'pickup' ? pickup : activeInput === 'dropoff' ? dropoff : typeof activeInput === 'number' ? stops[activeInput as number] : '';
                                    if (!query) return true;
                                    if (typeof query === 'string' && query === currentLocationName) return true;
                                    if (typeof query === 'object') return true; // Already selected
                                    return loc.toLowerCase().includes((query as string).toLowerCase());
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
                        <label className="text-[9px] font-medium text-slate-400 uppercase tracking-widest mb-1 block pl-1">Pick date & time</label>
                        <input
                            type="datetime-local"
                            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-md p-1.5 text-xs text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500/50"
                            value={scheduleTime}
                            onChange={(e) => setScheduleTime(e.target.value)}
                        />
                    </div>
                )}

                {/* 2. Config Dropdowns Row - Custom Selects */}
                <div className="flex items-center gap-3 mb-5 relative z-[5000]">
                    {/* Service Type */}
                    <CompactCustomSelect
                        width="w-36"
                        placeholder="Service type"
                        value={serviceType}
                        onChange={(val) => {
                            setServiceType(val);
                            if (onServiceChange) onServiceChange(val);
                        }}
                        options={[
                            { value: 'Instant Driver', label: 'Instant', icon: <FaBolt /> },
                            { value: 'Hourly Driver', label: 'Hourly', icon: <FaClock /> },
                            { value: 'Outstation', label: 'Outstation', icon: <FaMapMarkedAlt /> },
                            { value: 'Night Driver', label: 'Safe', icon: <FaMoon /> }
                        ]}
                    />

                    {/* Saved Vehicle */}
                    <CompactCustomSelect
                        width="w-36"
                        placeholder="Vehicle"
                        value={savedVehicle}
                        defaultIcon={<FaCar />}
                        onChange={(val) => setSavedVehicle(val)}
                        options={vehicles.map(v => ({
                            value: v._id || v.id,
                            label: `${v.model || v.vehicleModel || v.make}`,
                            icon: (v.type === '2w' || (v.category && v.category.includes('bike'))) ? <FaMotorcycle /> : <FaCar />
                        }))}
                    />
                </div>

                <div className="mt-auto">
                    {/* Recent & Saved Locations - Minimalist List */}
                    {!showSuggestions && (
                        <div className="grid grid-cols-2 gap-3 mb-4 animate-in fade-in slide-in-from-bottom-2">
                            {/* Left Column: Recent Locations */}
                            <div className="space-y-1.5">
                                <h3 className="text-[9px] font-medium text-slate-400 tracking-tight flex items-center gap-1 mb-1.5">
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
                                            <div className="w-6 h-6 rounded-full border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-blue-50/50 group-hover:border-blue-100 transition-all">
                                                <FaClock size={9} className="text-slate-400 group-hover:text-blue-500" />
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
                                <h3 className="text-[9px] font-medium text-slate-400 tracking-tight flex items-center gap-1 mb-1.5">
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
                                            <div className="w-6 h-6 rounded-full border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-blue-50/50 group-hover:border-blue-100 transition-all text-slate-400 group-hover:text-blue-500">
                                                {place.icon}
                                            </div>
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
                        className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!pickup || !dropoff || !savedVehicle || !serviceType}
                    >
                        Find drivers
                    </button>
                </div>
            </div>
        );
    }

    // --- PHASE 2: CONFIRMATION (Pricing & Finalize) ---
    if (phase === 'confirm') {

        const driverTiers = [
            {
                id: 'standard',
                name: 'Standard driver',
                desc: 'Affordable & reliable',
                price: 81,
                eta: '4 min',
                rating: '4.2+',
                badge: 'Most chosen',
                icon: <FaUser className="text-[10px]" />
            },
            {
                id: 'top_rated',
                name: 'Top rated driver',
                desc: 'High rating & reliability',
                price: 124,
                eta: '6 min',
                rating: '4.8+',
                icon: <FaStar className="text-[10px] text-amber-500" />
            },
            {
                id: 'premium',
                name: 'Premium driver',
                desc: 'Elite professional experience',
                price: 278,
                eta: '8 min',
                rating: '4.9+',
                icon: <FaShieldAlt className="text-[10px] text-blue-500" />
            },
        ];

        const selectedTier = driverTiers.find(t => t.id === vehicleType) || driverTiers[0];

        return (
            <div className="relative flex flex-col h-full max-h-[500px] animate-in fade-in slide-in-from-right-4 duration-300 font-sans text-slate-600 dark:text-slate-300 overflow-visible px-1 py-1">

                {/* Header */}
                <div className="mb-2 px-1">
                    <h2 className="text-sm font-semibold text-slate-800 dark:text-white leading-tight tracking-tight">Confirm your driver</h2>
                    <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-[10px] font-medium text-blue-600">2.5 km • 11 mins</span>
                    </div>
                </div>

                {/* Driver Type Selection - Slim Horizontal Rows */}
                <div className="flex-1 overflow-y-auto no-scrollbar space-y-1.5 mb-4 px-0.5">
                    {driverTiers.map((tier) => {
                        const isSelected = selectedTier.id === tier.id;
                        return (
                            <button
                                key={tier.id}
                                onClick={() => setVehicleType(tier.id)}
                                className={`w-full flex items-center justify-between p-2 rounded-lg border transition-all duration-200 relative overflow-hidden
                                    ${isSelected
                                        ? 'bg-blue-50/20 dark:bg-blue-900/10 border-blue-500/40 ring-1 ring-blue-500/5'
                                        : 'bg-white/50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800/60 hover:border-slate-200 dark:hover:border-slate-700'
                                    }
                                `}
                            >
                                {tier.badge && (
                                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-[7px] font-bold px-2 py-0.5 rounded-bl-lg tracking-wider uppercase">
                                        {tier.badge}
                                    </div>
                                )}

                                <div className="flex items-center gap-2.5">
                                    <div className="p-1.5 bg-blue-100 dark:bg-blue-900/20 rounded-full shrink-0">
                                        {React.cloneElement(tier.icon as React.ReactElement<any>, { className: "text-[10px]" })}
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <span className={`text-[10px] font-medium ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200'}`}>
                                            {tier.name}
                                        </span>
                                        <div className="text-[9px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                                            <span className="truncate max-w-[100px]">{tier.desc}</span>
                                            <span className="w-0.5 h-0.5 rounded-full bg-slate-300"></span>
                                            <span className="text-emerald-500">ETA {tier.eta}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className={`text-sm font-semibold ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                        ₹{tier.price}
                                    </div>
                                    <div className="text-[8px] font-normal text-slate-400 mt-0.5">
                                        Per trip
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Route & Instructions Row */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                    {/* Minimal Route */}
                    <div className="bg-white dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-lg p-2.5 relative">
                        <div className="absolute left-[13px] top-4 bottom-4 w-[1px] border-l border-dashed border-slate-200 dark:border-slate-700"></div>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 relative z-10">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 ring-2 ring-white dark:ring-slate-900 shadow-sm"></div>
                                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate">
                                    {typeof pickup === 'object' ? (pickup as any).name : pickup}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 relative z-10">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 shadow-sm"></div>
                                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate">
                                    {typeof dropoff === 'object' ? (dropoff as any).name : dropoff}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Special Instructions */}
                    <div className="bg-white dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-lg p-2.5 flex flex-col">
                        <span className="text-[9px] font-medium text-slate-400 mb-1.5 px-0.5 normal-case">Note for driver</span>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="e.g. Waiting at gate..."
                            className="bg-transparent border-none outline-none text-[10px] font-normal placeholder:text-slate-400 placeholder:font-normal resize-none flex-1 leading-relaxed px-0.5"
                        />
                    </div>
                </div>

                {/* Bottom Interaction Area */}
                <div className="mt-auto pt-1.5 space-y-2.5 relative overflow-visible z-[2000] border-t border-slate-50 dark:border-slate-800">

                    {/* Payment Selector Overlay - Ultra Minimalist Menu */}
                    {showPaymentSelector && (
                        <div className="absolute right-2 bottom-32 z-[5000] w-36 animate-in fade-in slide-in-from-bottom-2 duration-200">
                            {/* Invisible Backdrop */}
                            <div className="fixed inset-0 z-[-1]" onClick={() => setShowPaymentSelector(false)}></div>

                            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-1">
                                <div className="flex flex-col">
                                    {[
                                        { id: 'wallet', name: 'Wallet payment', icon: <FaCreditCard size={9} className="text-blue-500" /> },
                                        { id: 'cash', name: 'Cash', icon: <FaClock size={9} className="text-orange-500" /> },
                                        { id: 'upi', name: 'UPI / QR', icon: <FaBolt size={9} className="text-emerald-500" /> }
                                    ].map((pm) => (
                                        <button
                                            key={pm.id}
                                            onClick={() => {
                                                setPaymentMethod(pm.id as any);
                                                setShowPaymentSelector(false);
                                            }}
                                            className={`w-full flex items-center gap-2 p-1.5 rounded-md transition-colors ${paymentMethod === pm.id ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                                        >
                                            <div className="shrink-0 flex items-center justify-center w-4">
                                                {pm.icon}
                                            </div>
                                            <span className={`text-[10px] font-medium text-left ${paymentMethod === pm.id ? 'text-blue-600' : 'text-slate-600 dark:text-slate-300'}`}>
                                                {pm.name}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Payment Method Preview */}
                    <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                                {paymentMethod === 'cash' ? <FaClock size={10} className="text-orange-500" /> :
                                    paymentMethod === 'upi' ? <FaBolt size={10} className="text-emerald-500" /> :
                                        <FaCreditCard size={10} className="text-blue-500" />}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-medium text-slate-800 dark:text-slate-200 leading-none">
                                    {paymentMethod === 'wallet' ? 'Wallet payment' : paymentMethod === 'cash' ? 'Pay with cash' : 'UPI payment'}
                                </span>
                                <span className="text-[8px] text-slate-400 mt-0.5 font-medium">
                                    {paymentMethod === 'wallet' ? 'Balance: ₹1,240' : paymentMethod === 'cash' ? 'Pay to driver' : 'Scan & Pay'}
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowPaymentSelector(!showPaymentSelector)}
                            className={`text-[9px] font-medium transition-colors ${showPaymentSelector ? 'text-slate-400' : 'text-blue-500 hover:text-blue-600'}`}
                        >
                            {showPaymentSelector ? 'Close' : 'Change'}
                        </button>
                    </div>

                    <div className="space-y-1.5">
                        <button
                            onClick={() => {
                                onFindDrivers({
                                    pickup,
                                    dropoff,
                                    vehicleType: selectedTier.id,
                                    serviceType,
                                    savedVehicleId: savedVehicle,
                                    scheduled: isScheduled ? scheduleTime : null,
                                    fare: selectedTier.price,
                                    distance: estimate?.rawDistance,
                                    duration: estimate?.rawDuration,
                                    note: note,
                                    paymentMethod: paymentMethod
                                });
                            }}
                            className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium text-sm transition-all active:scale-[0.98] shadow-sm"
                        >
                            Confirm booking
                        </button>
                        <button
                            onClick={() => setPhase('search')}
                            className="w-full py-0.5 text-[10px] font-normal text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors underline decoration-dotted underline-offset-2 decoration-slate-300/40"
                        >
                            Modify locations
                        </button>
                    </div>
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
export const DesktopSearching = ({ onCancel, initialFare = 0, onRetry, onRebook }: { onCancel: () => void; initialFare?: number; onRetry?: () => void; onRebook?: () => void; }) => {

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
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => {
                                handleRetry();
                                if (onRetry) onRetry();
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium text-xs shadow-md transition-all active:scale-[0.98]"
                        >
                            Retry
                        </button>
                        <button
                            onClick={() => {
                                handleRetry();
                                if (onRebook) onRebook();
                            }}
                            className="bg-slate-800 hover:bg-slate-900 text-white py-2.5 rounded-lg font-medium text-xs shadow-md transition-all active:scale-[0.98]"
                        >
                            Rebook
                        </button>
                    </div>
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

                <h3 className="text-xs font-medium text-slate-700 dark:text-slate-200 tracking-tight mb-0.5">
                    Finding nearby drivers...
                </h3>
                <p className="text-[9px] text-slate-400 mb-3">Searching within your area</p>

                {/* Fare Display - Compact */}
                {initialFare > 0 && (
                    <div className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-lg px-3 py-2 border border-slate-100 dark:border-slate-700/50 mb-3">
                        <div className="flex items-center justify-between gap-4 text-[9px]">
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500 dark:text-slate-400">Initial</span>
                                <span className="font-medium text-slate-700 dark:text-slate-200">₹{initialFare}</span>
                                {appliedIncentive > 0 && (
                                    <>
                                        <span className="text-slate-300 dark:text-slate-600">+</span>
                                        <span className="text-slate-500 dark:text-slate-400">Extra</span>
                                        <span className="font-medium text-emerald-600 dark:text-emerald-400">+₹{appliedIncentive}</span>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-1 text-[10px]">
                                <span className="text-slate-500 dark:text-slate-400">Total</span>
                                <span className="font-medium text-slate-900 dark:text-white">₹{totalFare}</span>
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
                        <span className="text-[8px] text-slate-400 dark:text-slate-500 tracking-wide">Optional</span>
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
                    className="w-full py-2 text-[10px] font-normal text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
                >
                    Cancel request
                </button>
            </div>
        </div>
    );
}

/**
 * DesktopDriverMatched
 * Shows driver info in the panel
 */
export const DesktopDriverMatched = ({ driver, onCall, onMessage, onCancel, pickup, dropoff, otp, eta = '5 mins', bookingId }: any) => {
    const [overlay, setOverlay] = useState<'call' | 'chat' | 'cancel' | 'share' | null>(null);
    const [selectedReason, setSelectedReason] = useState<string | null>(null);
    const [chatInput, setChatInput] = useState('');
    const [messages, setMessages] = useState([
        { text: "I'm on my way!", sender: 'driver', time: '10:05 AM' }
    ]);

    const handleCallConfirm = () => {
        if (driver?.phone) {
            window.location.href = `tel:${driver.phone}`;
        }
        setOverlay(null);
    };

    const handleSendChat = () => {
        if (!chatInput.trim()) return;
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages([...messages, { text: chatInput, sender: 'me', time: now }]);
        setChatInput('');
        setTimeout(() => {
            setMessages(prev => [...prev, { text: "Got it, thanks!", sender: 'driver', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-2 duration-500 overflow-visible bg-transparent font-sans relative">

            {/* Arriving Info - Flat */}
            <div className="py-3 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 shrink-0">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-[12px] font-bold text-slate-800 dark:text-slate-100">
                        Arriving in {eta}
                    </span>
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                    2.4 km away
                </div>
            </div>

            <div className="flex-1 flex flex-col py-6">

                {/* Driver Profile Row - Flat */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="relative group">
                        <img
                            src={driver?.image || "/rider-app-assets/user-avatar.png"}
                            className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800 ring-offset-2 dark:ring-offset-slate-900 shadow-sm"
                            alt="Driver"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-blue-600 border-2 border-white dark:border-slate-900 rounded-full p-1 shadow-sm">
                            <FaShieldAlt className="text-white text-[8px]" />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">
                            {driver?.name || 'Driver'}
                        </h3>
                        <div className="flex items-center gap-2.5 mt-2">
                            <div className="flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                                <FaStar className="text-amber-400 text-[10px]" />
                                <span>{driver?.rating || '5.0'}</span>
                            </div>
                            <span className="text-slate-300 dark:text-slate-700">•</span>
                            <span className="text-xs font-medium text-slate-400">
                                {driver?.tripsCount || 'New'} trips
                            </span>
                        </div>
                    </div>
                </div>

                {/* OTP Section - Minimalist Box */}
                <div className="py-2 mb-8 flex flex-col items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 opacity-70">Share this OTP to start</span>
                    <div className="bg-slate-50 dark:bg-slate-900/40 w-full rounded-2xl p-6 flex flex-col items-center group hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-800">
                        <div className="text-4xl font-black text-slate-900 dark:text-white tracking-[0.25em] relative">
                            {otp || '5269'}
                            <div className="absolute -bottom-2 left-0 right-0 h-0.5 border-b-2 border-dashed border-slate-200 dark:border-slate-700 opacity-40"></div>
                        </div>
                        <p className="text-[10px] font-medium text-slate-400 mt-6 italic text-center leading-relaxed">
                            "Share OTP only after driver arrives"
                        </p>
                    </div>
                </div>

                {/* Action Grid (4 columns now, SOS removed) */}
                <div className="grid grid-cols-4 gap-3 mt-auto relative">
                    <button
                        onClick={() => setOverlay('call')}
                        className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group relative overflow-hidden"
                    >
                        <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                            <FaPhoneAlt size={14} className="text-slate-400 group-hover:text-blue-500" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Call</span>
                    </button>

                    <button
                        onClick={() => setOverlay('chat')}
                        className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                    >
                        <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                            <FaCommentAlt size={14} className="text-slate-400 group-hover:text-blue-500" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Chat</span>
                    </button>

                    <button
                        onClick={() => setOverlay('cancel')}
                        className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group"
                    >
                        <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-red-50 dark:group-hover:bg-red-900/20 flex items-center justify-center transition-colors">
                            <FaTimes size={14} className="text-slate-400 group-hover:text-red-500" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 group-hover:text-red-600 dark:group-hover:text-red-400">Cancel</span>
                    </button>

                    <button
                        onClick={() => setOverlay('share')}
                        className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                    >
                        <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 flex items-center justify-center transition-colors">
                            <FaMapMarkedAlt size={14} className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Share</span>
                    </button>
                </div>
            </div>

            {/* --- OVERLAYS --- */}

            {/* ☎️ Call Confirmation Popup */}
            {overlay === 'call' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm" onClick={() => setOverlay(null)}></div>
                    <div className="relative bg-white dark:bg-slate-900 w-full max-w-[280px] rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center animate-in zoom-in-95 duration-200">
                        <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                            <FaPhoneAlt size={20} />
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white text-center mb-1">Confirm call to {driver?.name || 'Driver'}?</h3>
                        <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-6">{driver?.phone || '+91 98765 43210'}</p>
                        <div className="grid grid-cols-2 gap-3 w-full">
                            <button onClick={() => setOverlay(null)} className="py-2.5 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
                            <button onClick={handleCallConfirm} className="py-2.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all">Call</button>
                        </div>
                    </div>
                </div>
            )}

            {/* 💬 Chat Overlay (Slide-up Panel) */}
            {overlay === 'chat' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex flex-col justify-end bg-black/5 dark:bg-black/20 animate-in fade-in duration-300">
                    <div className="absolute inset-0" onClick={() => setOverlay(null)}></div>
                    <div className="relative w-full h-[85%] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl border-t border-slate-100 dark:border-slate-800 flex flex-col animate-in slide-in-from-bottom duration-300 pointer-events-auto">
                        <div className="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto my-3 shrink-0"></div>

                        {/* Chat Header */}
                        <div className="flex items-center justify-between px-5 pb-4 border-b border-slate-50 dark:border-slate-800/60">
                            <div className="flex items-center gap-3">
                                <img src={driver?.image || "/rider-app-assets/user-avatar.png"} className="w-8 h-8 rounded-full object-cover" />
                                <div>
                                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{driver?.name || 'Vikram Singh'}</h4>
                                    <span className="text-[10px] text-emerald-500 font-bold">Online</span>
                                </div>
                            </div>
                            <button onClick={() => setOverlay(null)} className="p-2 text-slate-400"><FaTimes size={14} /></button>
                        </div>

                        {/* Message History */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}>
                                    <div className={`max-w-[85%] p-3 rounded-2xl text-[12px] font-medium leading-relaxed ${m.sender === 'me' ? 'bg-[#1A3A86] text-white rounded-tr-none shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'}`}>
                                        {m.text}
                                    </div>
                                    <span className="text-[8px] text-slate-400 mt-1 px-1">{m.time}</span>
                                </div>
                            ))}
                        </div>

                        {/* Quick Action Chips */}
                        <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
                            {["I'm at the gate", "Okay, thanks!", "Wait for 2 mins"].map((t, i) => (
                                <button key={i} onClick={() => setChatInput(t)} className="shrink-0 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-[10px] font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 transition-colors">{t}</button>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-50 dark:border-slate-800 flex items-center gap-2">
                            <input
                                autoFocus
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                                placeholder="Type a message..."
                                className="flex-1 bg-slate-50 dark:bg-slate-800 h-10 px-4 rounded-full text-xs font-medium outline-none text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-1 focus:ring-blue-500/20 transition-all"
                            />
                            <button
                                onClick={handleSendChat}
                                disabled={!chatInput.trim()}
                                className="w-10 h-10 bg-[#1A3A86] dark:bg-blue-600 text-white rounded-full flex items-center justify-center transition-all active:scale-90 disabled:opacity-50"
                            >
                                <FaCommentAlt size={12} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ❌ Cancel Reason Overlay */}
            {overlay === 'cancel' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex flex-col justify-end bg-black/5 dark:bg-black/20 animate-in fade-in duration-300">
                    <div className="absolute inset-0" onClick={() => setOverlay(null)}></div>
                    <div className="relative w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6 border-t border-slate-100 dark:border-slate-800 animate-in slide-in-from-bottom duration-300">
                        <div className="w-12 h-1 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-6"></div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Wait, don't cancel yet!</h3>
                        <p className="text-xs text-slate-500 mb-6">Please tell us why you want to cancel the ride.</p>

                        <div className="space-y-2 mb-8">
                            {["Driver is taking too long", "Change of plans", "Booked by mistake", "Other"].map(reason => (
                                <button
                                    key={reason}
                                    onClick={() => setSelectedReason(reason)}
                                    className={`w-full text-left p-3.5 rounded-xl border text-xs font-bold transition-all ${selectedReason === reason ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-500 text-blue-600 dark:text-blue-400' : 'bg-transparent border-slate-100 dark:border-slate-800 text-slate-500 hover:border-slate-300'}`}
                                >
                                    {reason}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button onClick={() => setOverlay(null)} className="py-3.5 rounded-xl font-bold text-xs text-slate-500 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 transition-colors">Go Back</button>
                            <button
                                onClick={() => {
                                    if (selectedReason) {
                                        onCancel(selectedReason);
                                        setOverlay(null);
                                    }
                                }}
                                disabled={!selectedReason}
                                className="py-3.5 rounded-xl bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-500/20 hover:bg-red-600 transition-all active:scale-[0.98] disabled:opacity-50"
                            >
                                Confirm Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 📤 Share Overlay */}
            {overlay === 'share' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm" onClick={() => setOverlay(null)}></div>
                    <div className="relative bg-white dark:bg-slate-900 w-full max-w-[300px] rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 p-6 animate-in zoom-in-95">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-[13px] font-bold text-slate-900 dark:text-white">Share trip details</h3>
                            <button onClick={() => setOverlay(null)} className="text-slate-400 hover:text-slate-600 transition-colors"><FaTimes size={14} /></button>
                        </div>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                            <button className="flex flex-col items-center gap-1.5 group">
                                <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-green-500 group-hover:bg-green-50 transition-colors shadow-sm">
                                    <MessageSquare size={18} />
                                </div>
                                <span className="text-[9px] font-bold text-slate-500">WhatsApp</span>
                            </button>
                            <button className="flex flex-col items-center gap-1.5 group">
                                <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-blue-400 group-hover:bg-blue-50 transition-colors shadow-sm">
                                    <Send size={18} />
                                </div>
                                <span className="text-[9px] font-bold text-slate-500">Telegram</span>
                            </button>
                            <button className="flex flex-col items-center gap-1.5 group">
                                <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 group-hover:bg-slate-100 transition-colors shadow-sm">
                                    <Mail size={18} />
                                </div>
                                <span className="text-[9px] font-bold text-slate-500">Email</span>
                            </button>
                            <button className="flex flex-col items-center gap-1.5 group">
                                <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 group-hover:bg-blue-50 transition-colors shadow-sm">
                                    <Copy size={18} />
                                </div>
                                <span className="text-[9px] font-bold text-slate-500">Copy Link</span>
                            </button>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div className="truncate text-[10px] font-medium text-slate-400">ddrive.app/trip/TRP-{bookingId?.slice(-6) || '29384'}</div>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(`https://ddrive.app/trip/${bookingId || '29384'}`);
                                }}
                                className="text-[10px] font-bold text-blue-600 dark:text-blue-400 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                            >
                                Copy
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


/**
 * DesktopDriverArrived
 * OTP Focused Screen
 */
export const DesktopDriverArrived = ({ driver, onCall, onMessage, onCancel, otp = "4 8 2 1" }: any) => {
    const [overlay, setOverlay] = useState<'call' | 'chat' | 'cancel' | 'share' | null>(null);
    const [selectedReason, setSelectedReason] = useState<string | null>(null);
    const [chatInput, setChatInput] = useState('');
    const [messages, setMessages] = useState([
        { text: "I'm here at the pickup point!", sender: 'driver', time: '10:12 AM' }
    ]);

    const handleCallConfirm = () => {
        if (driver?.phone) {
            window.location.href = `tel:${driver.phone}`;
        }
        setOverlay(null);
    };

    const handleSendChat = () => {
        if (!chatInput.trim()) return;
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages([...messages, { text: chatInput, sender: 'me', time: now }]);
        setChatInput('');
    };

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-2 duration-500 overflow-visible bg-transparent font-sans relative">

            {/* Flat Header */}
            <div className="py-6 text-center border-b border-slate-100 dark:border-slate-800/60 mb-8">
                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">Driver has arrived</h2>
                <p className="text-xs font-bold text-blue-600 animate-pulse uppercase tracking-wider">Please meet at the pickup point</p>
            </div>

            {/* OTP Focus - Flat */}
            <div className="flex-1 flex flex-col items-center justify-start py-4">
                <span className="text-[10px] font-bold text-slate-400 tracking-widest mb-4 opacity-70 px-1">Share this OTP to start</span>
                <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 rounded-3xl p-10 mb-6 flex flex-col items-center w-full max-w-[280px]">
                    <div className="text-5xl font-black text-slate-900 dark:text-white tracking-[0.3em] ml-[0.3em]">{otp}</div>
                </div>
                <p className="text-[11px] font-medium text-slate-500 text-center px-4 leading-relaxed max-w-[240px]">Share this code with your driver only when you are inside the vehicle</p>
            </div>

            {/* Action Row - Minimalist Icons */}
            <div className="mt-auto grid grid-cols-4 gap-3">
                <button
                    onClick={() => setOverlay('call')}
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                        <FaPhoneAlt size={14} className="text-slate-400 group-hover:text-blue-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Call</span>
                </button>

                <button
                    onClick={() => setOverlay('chat')}
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                        <FaCommentAlt size={14} className="text-slate-400 group-hover:text-blue-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Chat</span>
                </button>

                <button
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 flex items-center justify-center transition-colors">
                        <FaShieldAlt size={14} className="text-slate-400 group-hover:text-amber-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Safety</span>
                </button>

                <button
                    onClick={() => setOverlay('cancel')}
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-red-50 dark:group-hover:bg-red-900/20 flex items-center justify-center transition-colors">
                        <FaTimes size={14} className="text-slate-400 group-hover:text-red-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-red-600 dark:group-hover:text-red-400">Cancel</span>
                </button>
            </div>

            {/* Overlays Reused Logic (Consolidated) */}
            {overlay === 'call' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm" onClick={() => setOverlay(null)}></div>
                    <div className="relative bg-white dark:bg-slate-900 w-full max-w-[280px] rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center animate-in zoom-in-95">
                        <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4"><FaPhoneAlt size={20} /></div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6">Confirm call to {driver?.name || 'Driver'}?</h3>
                        <div className="grid grid-cols-2 gap-3 w-full">
                            <button onClick={() => setOverlay(null)} className="py-2.5 rounded-lg border border-slate-100 text-[11px] font-bold text-slate-500">Cancel</button>
                            <button onClick={handleCallConfirm} className="py-2.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold">Call</button>
                        </div>
                    </div>
                </div>
            )}

            {overlay === 'chat' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex flex-col justify-end">
                    <div className="absolute inset-0 bg-black/10" onClick={() => setOverlay(null)}></div>
                    <div className="relative w-full h-[85%] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl border-t border-slate-100 dark:border-slate-800 flex flex-col">
                        <div className="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto my-3 shrink-0"></div>
                        <div className="flex items-center justify-between px-5 pb-4 border-b border-slate-50 dark:border-slate-800/60">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Chat with {driver?.name || 'Driver'}</h4>
                            <button onClick={() => setOverlay(null)} className="p-2 text-slate-400"><FaTimes size={14} /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}>
                                    <div className={`max-w-[85%] p-3 rounded-2xl text-[12px] font-medium ${m.sender === 'me' ? 'bg-[#1A3A86] text-white rounded-tr-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'}`}>{m.text}</div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 flex gap-2">
                            <input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Type message..." className="flex-1 bg-slate-50 dark:bg-slate-800 h-10 px-4 rounded-full text-xs outline-none" />
                            <button onClick={handleSendChat} className="w-10 h-10 bg-[#1A3A86] text-white rounded-full flex items-center justify-center"><FaCommentAlt size={12} /></button>
                        </div>
                    </div>
                </div>
            )}

            {overlay === 'cancel' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex flex-col justify-end">
                    <div className="absolute inset-0 bg-black/10" onClick={() => setOverlay(null)}></div>
                    <div className="relative w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Reason for cancellation?</h3>
                        <div className="space-y-2 mb-6">
                            {["Driver not moving", "Longer wait than expected", "Wrong location", "Other"].map(r => (
                                <button key={r} onClick={() => setSelectedReason(r)} className={`w-full text-left p-3.5 rounded-xl border text-xs font-bold ${selectedReason === r ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-slate-100 text-slate-500'}`}>{r}</button>
                            ))}
                        </div>
                        <button onClick={() => selectedReason && onCancel(selectedReason)} disabled={!selectedReason} className="w-full py-4 rounded-xl bg-red-500 text-white font-bold text-xs disabled:opacity-50">Confirm Cancel</button>
                    </div>
                </div>
            )}
        </div>
    );
}


/**
 * DesktopRideInProgress
 * Screen during the trip
 */
export const DesktopRideInProgress = ({ driver, onCall, onMessage, onHelp, dropoff = "Destination" }: any) => {
    const [overlay, setOverlay] = useState<'call' | 'chat' | 'share' | null>(null);

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-2 duration-500 bg-transparent font-sans relative">

            {/* Flat Status Header */}
            <div className="py-2 mb-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 font-sans">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <h2 className="text-[13px] font-bold text-slate-800 dark:text-white leading-tight">Ride in progress</h2>
                </div>
                <div className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-full">Secure Trip</div>
            </div>

            {/* Destination Info - Flat */}
            <div className="mb-8 px-1">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 opacity-70">Heading to</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{dropoff}</p>
            </div>

            {/* Main Driver Info - Flat */}
            <div className="flex items-center gap-4 mb-10 group">
                <div className="relative shrink-0">
                    <img
                        src={driver?.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                        className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800 ring-offset-2 dark:ring-offset-slate-900 shadow-sm"
                        alt="Driver"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 text-[10px] font-black px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm border border-slate-100 dark:border-slate-700">
                        {driver?.rating || '4.8'} <FaStar className="text-amber-400 text-[9px]" />
                    </div>
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">{driver?.name || 'Driver'}</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded uppercase tracking-tighter">
                            {driver?.carModel || 'Toyota Etios'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 font-bold opacity-80">
                            {driver?.plateNumber || 'TS09 EA 4421'}
                        </span>
                    </div>
                </div>
            </div>

            {/* ETA Progress - Minimal */}
            <div className="flex-1 flex flex-col items-center justify-center py-6">
                <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-slate-50 dark:text-slate-900" />
                        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3" fill="transparent" strokeDasharray="289" strokeDashoffset="80" strokeLinecap="round" className="text-blue-600 drop-shadow-[0_0_8px_rgba(37,99,235,0.3)]" />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">12</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">minutes left</span>
                    </div>
                </div>
            </div>

            {/* Action Grid (3 cols for in-progress: Safety, Chat, Call) */}
            <div className="mt-auto grid grid-cols-3 gap-3">
                <button
                    onClick={() => onHelp?.()}
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 flex items-center justify-center transition-colors">
                        <FaShieldAlt size={14} className="text-slate-400 group-hover:text-amber-600" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-amber-700">Safety</span>
                </button>

                <button
                    onClick={() => setOverlay('chat')}
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                        <FaCommentAlt size={14} className="text-slate-400 group-hover:text-blue-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Chat</span>
                </button>

                <button
                    onClick={() => setOverlay('call')}
                    className="flex flex-col items-center justify-center gap-2 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                        <FaPhoneAlt size={14} className="text-slate-400 group-hover:text-blue-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-100">Call</span>
                </button>
            </div>

            {/* Overlays (Shared Logic) */}
            {overlay === 'call' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm" onClick={() => setOverlay(null)}></div>
                    <div className="relative bg-white dark:bg-slate-900 w-full max-w-[280px] rounded-2xl shadow-2xl p-6 flex flex-col items-center animate-in zoom-in-95">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 text-center">Confirm call to {driver?.name || 'Driver'}?</h3>
                        <div className="grid grid-cols-2 gap-3 w-full">
                            <button onClick={() => setOverlay(null)} className="py-2.5 rounded-lg border border-slate-100 text-[11px] font-bold text-slate-500">Cancel</button>
                            <button onClick={() => { if (driver?.phone) window.location.href = `tel:${driver.phone}`; setOverlay(null); }} className="py-2.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold">Call Now</button>
                        </div>
                    </div>
                </div>
            )}

            {overlay === 'chat' && (
                <div className="absolute inset-x-0 bottom-0 top-0 z-[100] flex flex-col justify-end">
                    <div className="absolute inset-0 bg-black/10" onClick={() => setOverlay(null)}></div>
                    <div className="relative w-full h-[85%] bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl flex flex-col animate-in slide-in-from-bottom">
                        <div className="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto my-3 shrink-0"></div>
                        <div className="flex-1 p-4 overflow-y-auto">
                            <div className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest my-8">End of previous messages</div>
                        </div>
                        <div className="p-4 border-t border-slate-50 dark:border-slate-800 flex gap-2">
                            <input placeholder="Message driver..." className="flex-1 bg-slate-50 dark:bg-slate-800 h-10 px-4 rounded-full text-xs outline-none" />
                            <button className="w-10 h-10 bg-[#1A3A86] text-white rounded-full flex items-center justify-center"><FaCommentAlt size={12} /></button>
                        </div>
                    </div>
                </div>
            )}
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
                <h2 className="text-lg font-medium text-slate-800 dark:text-white mb-1">You've arrived</h2>
                <p className="text-xs text-slate-500">Payment pending</p>
            </div>

            {/* Amount */}
            <div className="text-center mb-8">
                <div className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{amount}</div>
                <p className="text-[10px] text-slate-400 font-medium tracking-widest mt-1">Total amount</p>
            </div>

            {/* Payment Methods */}
            <div className="space-y-2 mb-4">
                <p className="text-[10px] font-medium text-slate-400 tracking-widest pl-1 mb-2">Select payment method</p>

                <button
                    onClick={() => setMethod('upi')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${method === 'upi' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 ring-1 ring-blue-500/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-blue-300'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center text-blue-600 shadow-sm border border-slate-100 dark:border-slate-600">
                            <FaCreditCard size={12} />
                        </div>
                        <div className="text-left">
                            <h4 className="text-xs font-medium text-slate-800 dark:text-white">UPI</h4>
                            <p className="text-[9px] text-slate-500 font-normal">GPay, PhonePe, Paytm</p>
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
                            <h4 className="text-xs font-medium text-slate-800 dark:text-white">Cash</h4>
                            <p className="text-[9px] text-slate-500 font-normal">Pay directly to driver</p>
                        </div>
                    </div>
                    {method === 'cash' && <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>}
                </button>
            </div>

            {/* Pay Button */}
            <div className="mt-auto">
                <button
                    onClick={() => onPay(method)}
                    className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-3.5 rounded-xl font-medium text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                    Pay driver {amount}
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
            <h3 className="text-base font-medium text-slate-800 dark:text-white mb-1">Waiting for driver confirmation</h3>
            <p className="text-[10px] text-slate-400 font-normal">Please wait while driver confirms the payment</p>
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
                <h2 className="text-lg font-medium text-slate-800 dark:text-white mb-1">Rate your experience</h2>
                <p className="text-xs text-slate-500 font-normal">How was your ride with Raju?</p>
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
                    placeholder="Write your feedback (optional)"
                    className="w-full h-24 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500/50 resize-none transition-all placeholder:text-slate-400 font-normal"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                ></textarea>
            </div>

            {/* Submit Button */}
            <div className="mt-auto">
                <button
                    onClick={() => onSubmit(rating, feedback)}
                    disabled={rating === 0}
                    className="w-full bg-[#1A3A86] hover:bg-[#153075] dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-medium text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                    Submit & finish
                </button>
            </div>
        </div>
    );
}
