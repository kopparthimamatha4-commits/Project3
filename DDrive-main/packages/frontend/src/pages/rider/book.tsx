import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { ArrowLeft, MapPin, Navigation, DollarSign, CreditCard, Wallet, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/router';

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

const RIDE_TYPES = [
    { id: 'mini', name: 'Mini', icon: '🚗', capacity: '4 seats', priceMultiplier: 1, eta: '2 min' },
    { id: 'sedan', name: 'Sedan', icon: '🚙', capacity: '4 seats', priceMultiplier: 1.3, eta: '3 min' },
    { id: 'suv', name: 'SUV', icon: '🚐', capacity: '6 seats', priceMultiplier: 1.6, eta: '5 min' },
];

const PAYMENT_METHODS = [
    { id: 'wallet', name: 'Wallet', icon: Wallet, balance: '₹1,255' },
    { id: 'cash', name: 'Cash', icon: DollarSign },
    { id: 'card', name: 'Card', icon: CreditCard },
];

export default function BookRide() {
    const router = useRouter();
    const [pickup, setPickup] = useState<any>(null);
    const [dropoff, setDropoff] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocus, setSearchFocus] = useState<'pickup' | 'dropoff' | null>(null);
    const [selectedRideType, setSelectedRideType] = useState('mini');
    const [selectedPayment, setSelectedPayment] = useState('wallet');
    const [estimatedFare, setEstimatedFare] = useState(0);

    // Filter locations based on search query
    const filteredLocations = HYDERABAD_LOCATIONS.filter(loc =>
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Calculate estimated fare
    useEffect(() => {
        if (pickup && dropoff) {
            const baseFare = 50;
            const perKmRate = 15;
            // Simple distance calculation (in real app, use proper distance API)
            const distance = Math.sqrt(
                Math.pow(dropoff.coords.lat - pickup.coords.lat, 2) +
                Math.pow(dropoff.coords.lng - pickup.coords.lng, 2)
            ) * 100; // Rough km conversion

            const rideType = RIDE_TYPES.find(r => r.id === selectedRideType);
            const fare = Math.round((baseFare + (distance * perKmRate)) * (rideType?.priceMultiplier || 1));
            setEstimatedFare(fare);
        }
    }, [pickup, dropoff, selectedRideType]);

    const handleLocationSelect = (location: any) => {
        if (searchFocus === 'pickup') {
            setPickup(location);
        } else if (searchFocus === 'dropoff') {
            setDropoff(location);
        }
        setSearchQuery('');
        setSearchFocus(null);
    };

    const handleFindDrivers = () => {
        if (!pickup || !dropoff) {
            alert('Please select both pickup and dropoff locations');
            return;
        }
        // Navigate to finding drivers page
        router.push({
            pathname: '/rider/finding-driver',
            query: {
                pickup: pickup.id,
                dropoff: dropoff.id,
                rideType: selectedRideType,
                payment: selectedPayment,
                fare: estimatedFare
            }
        });
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-3">
                    <button
                        onClick={() => router.back()}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Book a Ride</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Choose your destination and ride type
                        </p>
                    </div>
                </div>

                <div className="max-w-2xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Location Selection */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <MapPin size={16} className="text-blue-600 dark:text-blue-400" />
                                Select Locations
                            </h2>

                            {/* Pickup Location */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Pickup Location
                                </label>
                                <button
                                    onClick={() => {
                                        setSearchFocus('pickup');
                                        setSearchQuery('');
                                    }}
                                    className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-left hover:border-blue-300 dark:hover:border-blue-700 transition-colors flex items-center gap-2"
                                >
                                    <Navigation size={16} className="text-blue-600 dark:text-blue-400" />
                                    <span className="text-sm text-slate-900 dark:text-white flex-1">
                                        {pickup ? pickup.name : 'Current Location'}
                                    </span>
                                    <ChevronRight size={16} className="text-slate-400" />
                                </button>
                            </div>

                            {/* Dropoff Location */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Drop-off Location
                                </label>
                                <button
                                    onClick={() => {
                                        setSearchFocus('dropoff');
                                        setSearchQuery('');
                                    }}
                                    className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-left hover:border-blue-300 dark:hover:border-blue-700 transition-colors flex items-center gap-2"
                                >
                                    <MapPin size={16} className="text-red-600 dark:text-red-400" />
                                    <span className={`text-sm flex-1 ${dropoff ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                                        {dropoff ? dropoff.name : 'Search destination...'}
                                    </span>
                                    <ChevronRight size={16} className="text-slate-400" />
                                </button>
                            </div>

                            {/* Search Input & Suggestions */}
                            {searchFocus && (
                                <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search locations..."
                                        autoFocus
                                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                                    />
                                    <div className="max-h-48 overflow-y-auto space-y-1">
                                        {filteredLocations.map((location) => (
                                            <button
                                                key={location.id}
                                                onClick={() => handleLocationSelect(location)}
                                                className="w-full p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-colors text-left flex items-start gap-2"
                                            >
                                                <MapPin size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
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
                        </div>

                        {/* Ride Type Selection */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
                                Choose Ride Type
                            </h2>
                            <div className="grid grid-cols-3 gap-3">
                                {RIDE_TYPES.map((type) => (
                                    <button
                                        key={type.id}
                                        onClick={() => setSelectedRideType(type.id)}
                                        className={`p-3 rounded-lg border-2 transition-all ${selectedRideType === type.id
                                            ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
                                            }`}
                                    >
                                        <div className="text-2xl mb-1">{type.icon}</div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{type.name}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{type.capacity}</p>
                                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{type.eta}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
                                Payment Method
                            </h2>
                            <div className="space-y-2">
                                {PAYMENT_METHODS.map((method) => (
                                    <button
                                        key={method.id}
                                        onClick={() => setSelectedPayment(method.id)}
                                        className={`w-full p-3 rounded-lg border transition-all flex items-center gap-3 ${selectedPayment === method.id
                                            ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
                                            }`}
                                    >
                                        <method.icon size={20} className="text-blue-600 dark:text-blue-400" />
                                        <span className="text-sm font-medium text-slate-900 dark:text-white flex-1 text-left">
                                            {method.name}
                                        </span>
                                        {method.balance && (
                                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                                {method.balance}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Fare Estimate & CTA */}
                        <div className="p-6">
                            {estimatedFare > 0 && (
                                <div className="mb-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-slate-700 dark:text-slate-300">Estimated Fare</span>
                                        <span className="text-xl font-bold text-blue-600 dark:text-blue-400">₹{estimatedFare}</span>
                                    </div>
                                </div>
                            )}
                            <button
                                onClick={handleFindDrivers}
                                disabled={!pickup || !dropoff}
                                className="w-full py-3 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                                <Navigation size={18} />
                                Find Drivers
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

BookRide.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
