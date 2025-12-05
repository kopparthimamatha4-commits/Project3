import React, { useState } from 'react';
import { ArrowLeft, MapPin, Plus } from 'lucide-react';

interface LocationSelectionProps {
    onBack: () => void;
    onConfirm: (pickup: string, dropoff: string) => void;
}

export const LocationSelection: React.FC<LocationSelectionProps> = ({ onBack, onConfirm }) => {
    const [pickup, setPickup] = useState('Current Location');
    const [dropoff, setDropoff] = useState('');

    const handleConfirm = () => {
        if (pickup && dropoff) {
            onConfirm(pickup, dropoff);
        }
    };

    return (
        <div className="bg-white h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex items-center gap-4 shadow-sm z-10">
                <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full">
                    <ArrowLeft size={20} />
                </button>
                <h2 className="font-semibold text-lg">Plan your ride</h2>
            </div>

            {/* Inputs */}
            <div className="p-4 space-y-4">
                <div className="flex gap-3">
                    <div className="flex flex-col items-center pt-2 gap-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                        <div className="w-0.5 h-10 bg-slate-200 flex-1"></div>
                        <div className="w-2 h-2 bg-slate-900 rounded-none"></div>
                    </div>
                    <div className="flex-1 space-y-3">
                        <input
                            type="text"
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                            className="w-full bg-slate-100 p-3 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Pickup location"
                        />
                        <input
                            type="text"
                            value={dropoff}
                            onChange={(e) => setDropoff(e.target.value)}
                            className="w-full bg-slate-100 p-3 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Where to?"
                            autoFocus
                        />
                    </div>
                    <button className="pt-2 text-slate-400 hover:text-slate-600">
                        <Plus size={20} />
                    </button>
                </div>
            </div>

            {/* Suggestions */}
            <div className="flex-1 overflow-auto p-2">
                <div
                    onClick={() => { setDropoff('Central Station'); handleConfirm(); }}
                    className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-xl cursor-pointer border-b border-slate-50"
                >
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="font-semibold text-slate-900">Central Station</p>
                        <p className="text-sm text-slate-500">123 Railway Ave</p>
                    </div>
                </div>
                <div
                    onClick={() => { setDropoff('Airport Terminal 1'); handleConfirm(); }}
                    className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-xl cursor-pointer border-b border-slate-50"
                >
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="font-semibold text-slate-900">Airport Terminal 1</p>
                        <p className="text-sm text-slate-500">International Blvd</p>
                    </div>
                </div>
            </div>

            {/* Confirm Button (Mobile mostly) */}
            <div className="p-4 border-t border-slate-100">
                <button
                    onClick={handleConfirm}
                    disabled={!dropoff}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                >
                    Confirm Locations
                </button>
            </div>
        </div>
    );
};
