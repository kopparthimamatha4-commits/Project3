import React, { useState } from 'react';
import { useRouter } from 'next/router';
import {
    FaCar,
    FaPlus,
    FaClock,
    FaMapMarkedAlt,
    FaMapMarkerAlt,
    FaLocationArrow,
    FaTimes,
    FaSearch,
    FaMotorcycle,
    FaStar,
    FaCrown,
    FaCalendarAlt
} from 'react-icons/fa';
import { MdMyLocation } from 'react-icons/md';

// Hyderabad locations database
const HYDERABAD_LOCATIONS = [
    { id: '1', name: 'Hitech City', address: 'Madhapur, Hyderabad', coords: { lat: 17.4485, lng: 78.3908 } },
    { id: '2', name: 'Gachibowli', address: 'Financial District, Hyderabad', coords: { lat: 17.4399, lng: 78.3489 } },
    { id: '3', name: 'Kondapur', address: 'IT Hub, Hyderabad', coords: { lat: 17.4647, lng: 78.3654 } },
    { id: '4', name: 'Jubilee Hills', address: 'Jubilee Hills, Hyderabad', coords: { lat: 17.4326, lng: 78.4071 } },
    { id: '5', name: 'Banjara Hills', address: 'Banjara Hills, Hyderabad', coords: { lat: 17.4239, lng: 78.4738 } },
    { id: '6', name: 'Kukatpally', address: 'Kukatpally, Hyderabad', coords: { lat: 17.4849, lng: 78.4138 } },
    { id: '7', name: 'Secunderabad', address: 'Secunderabad, Hyderabad', coords: { lat: 17.4399, lng: 78.4983 } },
    { id: '8', name: 'Charminar', address: 'Old City, Hyderabad', coords: { lat: 17.3616, lng: 78.4747 } },
    { id: '9', name: 'RGIA Airport', address: 'Shamshabad, Hyderabad', coords: { lat: 17.2403, lng: 78.4294 } },
    { id: '10', name: 'Madhapur', address: 'Madhapur, Hyderabad', coords: { lat: 17.4474, lng: 78.3914 } },
];

const SAVED_VEHICLES = [
    { id: 'v1', name: 'Honda Activa', type: 'two-wheeler', number: 'TS09AB1234' },
    { id: 'v2', name: 'Maruti Swift', type: 'four-wheeler', number: 'TS09CD5678' },
];

const DRIVER_TYPES = [
    { id: 'standard', label: 'Standard', icon: FaStar, price: '₹50', desc: 'Regular service' },
    { id: 'premium', label: 'Premium', icon: FaCrown, price: '₹80', desc: 'Premium comfort' },
];

const VEHICLE_TYPES = [
    { id: 'two-wheeler', label: 'Two-Wheeler', icon: FaMotorcycle },
    { id: 'four-wheeler', label: 'Four-Wheeler', icon: FaCar },
];

interface BookingPanelProps {
    onFindDrivers?: (bookingData: any) => void;
}

export default function BookingPanel({ onFindDrivers }: BookingPanelProps) {
    const router = useRouter();

    const [rideType, setRideType] = useState('ride');
    const [pickup, setPickup] = useState<any>({
        name: 'Current Location',
        type: 'current',
        coords: { lat: 17.385, lng: 78.4867 } // Default Hyderabad coordinates
    });
    const [dropoff, setDropoff] = useState<any>(null);
    const [stops, setStops] = useState<any[]>([]);
    const [driverType, setDriverType] = useState('standard');
    const [vehicleType, setVehicleType] = useState('four-wheeler');
    const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocus, setSearchFocus] = useState<'pickup' | 'dropoff' | number | null>(null);
    const [scheduleDate, setScheduleDate] = useState('');
    const [scheduleTime, setScheduleTime] = useState('');
    const [tripType, setTripType] = useState('one-way');

    const filteredLocations = HYDERABAD_LOCATIONS
        .filter(loc =>
            loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            loc.address.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => a.name.localeCompare(b.name));

    const handleLocationSelect = (location: any) => {
        if (searchFocus === 'pickup') {
            setPickup(location);
        } else if (searchFocus === 'dropoff') {
            setDropoff(location);
        } else if (typeof searchFocus === 'number') {
            const newStops = [...stops];
            newStops[searchFocus] = location;
            setStops(newStops);
        }
        setSearchQuery('');
        setSearchFocus(null);
    };

    const addStop = () => {
        setStops([...stops, null]);
    };

    const removeStop = (index: number) => {
        setStops(stops.filter((_, i) => i !== index));
    };

    const handleFindDrivers = () => {
        if (!dropoff) {
            alert('Please select a drop-off location');
            return;
        }

        const bookingData = {
            type: rideType,
            pickup,
            dropoff,
            stops,
            driverType,
            vehicleType,
            vehicle: selectedVehicle,
            schedule: rideType === 'schedule' ? { date: scheduleDate, time: scheduleTime } : null,
            outstation: rideType === 'outstation' ? { tripType } : null,
        };

        if (onFindDrivers) {
            onFindDrivers(bookingData);
        } else {
            router.push({
                pathname: '/rider/finding-driver',
                query: {
                    pickup: pickup.id || 'current',
                    dropoff: dropoff.id,
                    type: rideType,
                    driverType,
                    vehicleType,
                }
            });
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-0 h-[480px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
            {/* LEFT COLUMN - Booking Controls */}
            <div className="bg-white dark:bg-slate-900 overflow-y-auto">
                <div className="p-3 space-y-3">

                    {/* Ride Type Selector */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setRideType('ride')}
                            className={`flex-1 px-3 py-2 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${rideType === 'ride'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                        >
                            <FaCar className="text-xs" />
                            <span>Ride</span>
                        </button>
                        <button
                            onClick={() => setRideType('multi-stop')}
                            className={`flex-1 px-3 py-2 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${rideType === 'multi-stop'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                        >
                            <FaPlus className="text-xs" />
                            <span>Multi-Stop</span>
                        </button>
                        <button
                            onClick={() => setRideType('schedule')}
                            className={`flex-1 px-3 py-2 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${rideType === 'schedule'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                        >
                            <FaClock className="text-xs" />
                            <span>Schedule</span>
                        </button>
                        <button
                            onClick={() => setRideType('outstation')}
                            className={`flex-1 px-3 py-2 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${rideType === 'outstation'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                        >
                            <FaMapMarkedAlt className="text-xs" />
                            <span>Outstation</span>
                        </button>
                    </div>

                    {/* Location Inputs */}
                    <div className="space-y-2">
                        {/* Pickup */}
                        <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Pickup</label>
                            <button
                                onClick={() => {
                                    setSearchFocus('pickup');
                                    setSearchQuery('');
                                }}
                                className="w-full p-2.5 text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-center gap-2"
                            >
                                <MdMyLocation className="text-blue-600 dark:text-blue-400 text-base flex-shrink-0" />
                                <span className="text-sm text-slate-900 dark:text-white truncate flex-1">
                                    {pickup?.name || 'Current Location'}
                                </span>
                            </button>
                        </div>

                        {/* Dropoff */}
                        <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Drop-off</label>
                            <button
                                onClick={() => {
                                    setSearchFocus('dropoff');
                                    setSearchQuery('');
                                }}
                                className="w-full p-2.5 text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-center gap-2"
                            >
                                <FaMapMarkerAlt className="text-red-600 dark:text-red-400 text-base flex-shrink-0" />
                                <span className={`text-sm truncate flex-1 ${dropoff ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                                    {dropoff?.name || 'Where to?'}
                                </span>
                            </button>
                        </div>

                        {/* Multi-Stop Additional Stops */}
                        {rideType === 'multi-stop' && stops.map((stop, index) => (
                            <div key={index} className="flex gap-2">
                                <button
                                    onClick={() => {
                                        setSearchFocus(index);
                                        setSearchQuery('');
                                    }}
                                    className="flex-1 p-2.5 text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-center gap-2"
                                >
                                    <FaMapMarkerAlt className="text-orange-600 dark:text-orange-400 text-base flex-shrink-0" />
                                    <span className={`text-sm truncate flex-1 ${stop ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                                        {stop?.name || `Stop ${index + 1}`}
                                    </span>
                                </button>
                                <button
                                    onClick={() => removeStop(index)}
                                    className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-red-400 dark:hover:border-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                                >
                                    <FaTimes className="text-red-600 dark:text-red-400 text-sm" />
                                </button>
                            </div>
                        ))}

                        {/* Add Stop Button */}
                        {rideType === 'multi-stop' && (
                            <button
                                onClick={addStop}
                                className="w-full p-2 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                            >
                                <FaPlus className="text-xs" />
                                Add Stop
                            </button>
                        )}

                        {/* Schedule Date & Time */}
                        {rideType === 'schedule' && (
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Date</label>
                                    <input
                                        type="date"
                                        value={scheduleDate}
                                        onChange={(e) => setScheduleDate(e.target.value)}
                                        className="w-full p-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Time</label>
                                    <input
                                        type="time"
                                        value={scheduleTime}
                                        onChange={(e) => setScheduleTime(e.target.value)}
                                        className="w-full p-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Outstation Trip Type */}
                        {rideType === 'outstation' && (
                            <div>
                                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Trip Type</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => setTripType('one-way')}
                                        className={`p-2.5 text-sm font-medium rounded-lg border transition-all ${tripType === 'one-way'
                                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                                            }`}
                                    >
                                        One-Way
                                    </button>
                                    <button
                                        onClick={() => setTripType('round-trip')}
                                        className={`p-2.5 text-sm font-medium rounded-lg border transition-all ${tripType === 'round-trip'
                                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                                            }`}
                                    >
                                        Round-Trip
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Search Suggestions */}
                    {searchFocus !== null && (
                        <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex items-center gap-2 mb-2">
                                <FaSearch className="text-slate-400 text-sm" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search locations..."
                                    autoFocus
                                    className="flex-1 px-2 py-1 text-sm rounded border-none bg-transparent text-slate-900 dark:text-white focus:outline-none"
                                />
                                <button
                                    onClick={() => setSearchFocus(null)}
                                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                                >
                                    <FaTimes className="text-slate-400 text-xs" />
                                </button>
                            </div>
                            <div className="max-h-40 overflow-y-auto space-y-1">
                                {filteredLocations.map((location) => (
                                    <button
                                        key={location.id}
                                        onClick={() => handleLocationSelect(location)}
                                        className="w-full p-2 rounded hover:bg-white dark:hover:bg-slate-700 transition-colors text-left flex items-start gap-2"
                                    >
                                        <FaMapMarkerAlt className="text-slate-400 text-xs mt-0.5 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                                                {location.name}
                                            </p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                                {location.address}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Driver & Vehicle Selection - 2 Column Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        {/* Driver Type */}
                        <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">Driver Type</label>
                            <div className="space-y-2">
                                {DRIVER_TYPES.map((type) => {
                                    const Icon = type.icon;
                                    return (
                                        <button
                                            key={type.id}
                                            onClick={() => setDriverType(type.id)}
                                            className={`w-full p-2 rounded-lg border transition-all text-left ${driverType === type.id
                                                ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                                                : 'border-slate-200 dark:border-slate-700 hover:border-blue-400'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Icon className={`text-sm ${driverType === type.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`} />
                                                <div className="flex-1">
                                                    <p className={`text-xs font-medium ${driverType === type.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                                        {type.label}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{type.price}</p>
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Vehicle Type */}
                        <div>
                            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">Vehicle Type</label>
                            <div className="space-y-2">
                                {VEHICLE_TYPES.map((type) => {
                                    const Icon = type.icon;
                                    return (
                                        <button
                                            key={type.id}
                                            onClick={() => setVehicleType(type.id)}
                                            className={`w-full p-2 rounded-lg border transition-all text-left ${vehicleType === type.id
                                                ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                                                : 'border-slate-200 dark:border-slate-700 hover:border-blue-400'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Icon className={`text-sm ${vehicleType === type.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`} />
                                                <p className={`text-xs font-medium ${vehicleType === type.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                                    {type.label}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Your Vehicle Selection */}
                    <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Your Vehicle (Optional)</label>
                        <select
                            value={selectedVehicle?.id || ''}
                            onChange={(e) => {
                                const vehicle = SAVED_VEHICLES.find(v => v.id === e.target.value);
                                setSelectedVehicle(vehicle || null);
                            }}
                            className="w-full p-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Select Vehicle</option>
                            {SAVED_VEHICLES.map((vehicle) => (
                                <option key={vehicle.id} value={vehicle.id}>
                                    {vehicle.name} ({vehicle.number})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Find Drivers Button */}
                    <button
                        onClick={handleFindDrivers}
                        disabled={!dropoff}
                        className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-semibold text-sm transition-all shadow-sm hover:shadow disabled:shadow-none flex items-center justify-center gap-2"
                    >
                        <FaSearch className="text-sm" />
                        {dropoff ? 'Find Drivers' : 'Select Destination'}
                    </button>
                </div>
            </div>

            {/* RIGHT COLUMN - Google Maps Static API */}
            <div className="relative bg-slate-100 dark:bg-slate-800 overflow-hidden">
                {/* Google Maps Static Image */}
                {pickup && dropoff && pickup.coords && dropoff.coords ? (
                    <img
                        src={`https://maps.googleapis.com/maps/api/staticmap?size=600x480&maptype=roadmap&markers=color:blue%7Clabel:A%7C${pickup.coords.lat},${pickup.coords.lng}&markers=color:red%7Clabel:B%7C${dropoff.coords.lat},${dropoff.coords.lng}&path=color:0x3b82f6%7Cweight:4%7C${pickup.coords.lat},${pickup.coords.lng}%7C${dropoff.coords.lat},${dropoff.coords.lng}&key=YOUR_GOOGLE_MAPS_API_KEY`}
                        alt="Route Map"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            // Fallback: Show placeholder on error
                            e.currentTarget.style.display = 'none';
                            const parent = e.currentTarget.parentElement;
                            if (parent) {
                                parent.innerHTML = `
                                    <div class="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                                        <div class="h-full w-full opacity-10" style="background-image: linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px); background-size: 20px 20px;"></div>
                                        <div class="absolute inset-0 flex items-center justify-center">
                                            <div class="text-center">
                                                <p class="text-sm font-semibold text-slate-600 dark:text-slate-400">Map Preview</p>
                                                <p class="text-xs text-slate-500 dark:text-slate-500 mt-1">Route visualization</p>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }
                        }}
                    />
                ) : pickup && pickup.coords ? (
                    <img
                        src={`https://maps.googleapis.com/maps/api/staticmap?center=${pickup.coords.lat},${pickup.coords.lng}&zoom=13&size=600x480&maptype=roadmap&markers=color:blue%7Clabel:A%7C${pickup.coords.lat},${pickup.coords.lng}&key=YOUR_GOOGLE_MAPS_API_KEY`}
                        alt="Current Location Map"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            // Fallback: Show placeholder on error
                            e.currentTarget.style.display = 'none';
                            const parent = e.currentTarget.parentElement;
                            if (parent) {
                                parent.innerHTML = `
                                    <div class="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                                        <div class="h-full w-full opacity-10" style="background-image: linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px); background-size: 20px 20px;"></div>
                                        <div class="absolute inset-0 flex items-center justify-center">
                                            <div class="text-center">
                                                <p class="text-sm font-semibold text-slate-600 dark:text-slate-400">Map Preview</p>
                                                <p class="text-xs text-slate-500 dark:text-slate-500 mt-1">Select destination to view route</p>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }
                        }}
                    />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                        <div className="h-full w-full opacity-10" style={{
                            backgroundImage: 'linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)',
                            backgroundSize: '20px 20px'
                        }}></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <MdMyLocation className="text-4xl text-slate-400 mx-auto mb-2" />
                                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Map Preview</p>
                                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Select destination to view route</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Map Overlay Info */}
                {dropoff && pickup && pickup.coords && dropoff.coords && (
                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 z-10">
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <p className="text-xs font-semibold text-slate-900 dark:text-white">Route Preview</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{pickup.name} → {dropoff.name}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                                    ~{Math.round(Math.sqrt(
                                        Math.pow(dropoff.coords.lat - pickup.coords.lat, 2) +
                                        Math.pow(dropoff.coords.lng - pickup.coords.lng, 2)
                                    ) * 100)} km
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Estimated</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
