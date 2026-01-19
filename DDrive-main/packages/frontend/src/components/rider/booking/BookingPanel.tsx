import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaLocationArrow, FaClock, FaCreditCard, FaChevronDown, FaCar, FaMotorcycle, FaBolt, FaLeaf } from 'react-icons/fa';

interface BookingPanelProps {
    onFindDrivers: (data: any) => void;
    destFromParent?: any;
}

export default function BookingPanel({ onFindDrivers, destFromParent }: BookingPanelProps) {
    const [pickup, setPickup] = useState('Current Location');
    const [dropoff, setDropoff] = useState('');
    const [rideType, setRideType] = useState('mini');

    useEffect(() => {
        if (destFromParent) {
            setDropoff(destFromParent.name || destFromParent.address);
        }
    }, [destFromParent]);

    const rideOptions = [
        { id: 'mini', name: 'Mini', time: '3 min', price: '₹240', icon: <FaCar />, desc: 'Comfy hatchbacks' },
        { id: 'prime', name: 'Prime', time: '5 min', price: '₹310', icon: <FaCar />, desc: 'Spacious sedans' },
        { id: 'bike', name: 'Bike', time: '2 min', price: '₹90', icon: <FaMotorcycle />, desc: 'Beat the traffic' },
    ];

    const handleFind = () => {
        if (!dropoff) {
            alert('Please enter a destination');
            return;
        }
        onFindDrivers({
            pickup: { name: pickup, coords: { lat: 17.385, lng: 78.486 } }, // Mock
            dropoff: { name: dropoff, coords: { lat: 17.440, lng: 78.348 } }, // Mock
            rideType
        });
    };

    return (
        <div className="flex flex-col h-full">
            {/* Inputs */}
            <div className="space-y-3 mb-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 shrink-0"></div>
                    <input
                        className="bg-transparent w-full text-sm font-bold text-slate-900 dark:text-white outline-none placeholder:text-slate-400"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="Current Location"
                    />
                    <FaLocationArrow size={12} className="text-slate-400" />
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                    <input
                        className="bg-transparent w-full text-sm font-bold text-slate-900 dark:text-white outline-none placeholder:text-slate-400"
                        value={dropoff}
                        onChange={(e) => setDropoff(e.target.value)}
                        placeholder="Enter destination"
                    />
                </div>
            </div>

            {/* Ride Selection */}
            <div className="space-y-2 mb-4 overflow-y-auto flex-1 h-32 pr-1 custom-scrollbar">
                {rideOptions.map(option => (
                    <button
                        key={option.id}
                        onClick={() => setRideType(option.id)}
                        className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${rideType === option.id ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-md transform scale-[1.02]' : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-100 dark:border-slate-700 hover:border-slate-300'}`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${rideType === option.id ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-700'}`}>
                                {option.icon}
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-sm">{option.name}</div>
                                <div className={`text-[10px] font-medium ${rideType === option.id ? 'text-white/80 dark:text-slate-500/80' : 'text-slate-400'}`}>{option.time} • {option.desc}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-sm">{option.price}</div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Payment & Action */}
            <div className="mt-auto space-y-3">
                <div className="flex items-center justify-between px-1">
                    <button className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 px-2 py-1 rounded-lg transition-colors">
                        <FaCreditCard /> Cash <FaChevronDown size={10} />
                    </button>
                    <button className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 px-2 py-1 rounded-lg transition-colors">
                        Promo Code
                    </button>
                </div>

                <button
                    onClick={handleFind}
                    className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-xl font-bold text-base shadow-xl shadow-slate-200 dark:shadow-none active:scale-[0.98] transition-all"
                >
                    Find Driver
                </button>
            </div>
        </div>
    );
}
