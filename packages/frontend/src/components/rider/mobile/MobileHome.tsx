import React from 'react';
import { FaSearch, FaHistory } from 'react-icons/fa';
import { IconlyCar, IconlyLocation, IconlyTime, IconlyShieldDone, IconlyEarth, IconlyTimeCircle } from '@/components/common/IconlyIcons';

interface MobileHomeProps {
    onWhereToClick: () => void;
    onModeSelect: (mode: string) => void;
    onLocationSelect: (location: any) => void;
    recentLocations?: any[];
    currentLocation?: string;
    onToggleLocation?: () => void;
    isLocationEnabled?: boolean;
}

export const MobileHome: React.FC<MobileHomeProps> = ({
    onWhereToClick,
    onModeSelect,
    onLocationSelect,
    recentLocations = [],
    currentLocation = "Locating...",
    onToggleLocation,
    isLocationEnabled = false
}) => {

    const topPlaces = [
        { name: 'Hitech City', address: 'Madhapur', lat: 17.4435, lng: 78.3772, image: '/rider-app-assets/Hitech-City.png' },
        { name: 'Charminar', address: 'Old City', lat: 17.3616, lng: 78.4747, image: '/rider-app-assets/Charminar.png' },
        { name: 'IKEA Store', address: 'Raidurg', lat: 17.4399, lng: 78.3756, image: '/rider-app-assets/IKEA-Store.png' },
        { name: 'Airport', address: 'Shamshabad', lat: 17.2403, lng: 78.4294, image: '/rider-app-assets/RGIA-Hyderabad.png' },
    ];

    const services = [
        { id: 'daily', name: 'Daily', icon: IconlyCar, color: 'bg-slate-50 text-slate-600' },
        { id: 'safe', name: 'Safe', icon: IconlyShieldDone, color: 'bg-slate-50 text-slate-600' },
        { id: 'outstation', name: 'Outstation', icon: IconlyEarth, color: 'bg-slate-50 text-slate-600' },
        { id: 'hourly', name: 'Hourly', icon: IconlyTimeCircle, color: 'bg-slate-50 text-slate-600' },
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-white overflow-y-auto font-sans">

            {/* Top Config: Search Bar Replaces Header */}
            <div className="p-4 sticky top-0 bg-white z-10 pb-2">
                {/* Location Indicator + Toggle */}
                <div className="flex items-center justify-between mb-2 px-1">
                    <div className="flex items-center gap-1.5 flex-1 min-w-0">
                        <IconlyLocation size={12} className={isLocationEnabled ? "text-blue-500" : "text-slate-400"} />
                        <span className="text-[10px] font-bold text-slate-800 truncate">{currentLocation}</span>
                    </div>
                    {onToggleLocation && (
                        <button
                            onClick={onToggleLocation}
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full border transition-colors ${isLocationEnabled
                                    ? 'bg-blue-50 text-blue-600 border-blue-100'
                                    : 'bg-slate-50 text-slate-500 border-slate-100'
                                }`}
                        >
                            {isLocationEnabled ? "ON" : "OFF"}
                        </button>
                    )}
                </div>

                <button
                    onClick={onWhereToClick}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 px-3 flex items-center gap-3 transition-colors hover:bg-slate-100"
                >
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-sm shrink-0"></div>
                    <span className="text-xs text-slate-400 flex-1 text-left">Where to?</span>
                    <div className="text-slate-400">
                        <FaSearch size={10} />
                    </div>
                </button>
            </div>

            {/* Services - Compact Row */}
            <div className="px-4 py-2">
                <div className="flex justify-between gap-1 overflow-x-auto scrollbar-hide">
                    {services.map(s => (
                        <button
                            key={s.id}
                            onClick={() => onModeSelect(s.id)}
                            className="flex flex-col items-center gap-1.5 min-w-[60px] active:opacity-70 transition-opacity"
                        >
                            <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center border border-slate-100`}>
                                <s.icon size={18} color="currentColor" className="text-slate-700" />
                            </div>
                            <span className="text-[9px] text-slate-500">{s.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Recent Locations - Minimal List (No Card) */}
            <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Recent</h3>
                </div>
                <div className="flex flex-col">
                    {recentLocations.length > 0 ? recentLocations.map((loc, idx) => (
                        <button
                            key={idx}
                            onClick={() => onLocationSelect(loc)}
                            className="w-full flex items-center gap-3 py-2.5 border-b border-slate-50 last:border-0 text-left active:bg-slate-50 transition-colors group"
                        >
                            <div className="text-slate-300 group-hover:text-slate-500 transition-colors shrink-0">
                                <FaHistory size={11} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-bold text-slate-700 truncate">{loc.name}</div>
                                <div className="text-[9px] text-slate-400 truncate">{loc.address}</div>
                            </div>
                        </button>
                    )) : (
                        <div className="py-2 text-[9px] text-slate-400">No recent rides</div>
                    )}
                </div>
            </div>

            {/* Top Places - Flat Grid */}
            <div className="px-4 py-2 pb-6">
                <h3 className="text-[9px] font-bold text-slate-300 uppercase tracking-wider mb-2">Around You</h3>
                <div className="grid grid-cols-2 gap-2">
                    {topPlaces.map((place, idx) => (
                        <button
                            key={idx}
                            onClick={() => onLocationSelect(place)}
                            className="relative aspect-[16/9] rounded-lg overflow-hidden border border-slate-100 bg-slate-50 active:scale-[0.98] transition-all"
                        >
                            <img src={place.image} alt={place.name} className="w-full h-full object-cover opacity-90" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2">
                                <span className="text-white font-bold text-[10px] tracking-wide">{place.name}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

        </div>
    );
};
