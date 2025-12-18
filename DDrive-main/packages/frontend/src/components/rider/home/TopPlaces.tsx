import React from 'react';

// Static Data for Top Places
const TOP_PLACES = [
    { id: 1, name: 'RGIA Airport', rides: '3.2k', image: '/rider-app-assets/RGIA-Hyderabad.png', address: 'Shamshabad', lat: 17.2403, lng: 78.4294 },
    { id: 2, name: 'Charminar', rides: '2.8k', image: '/rider-app-assets/Charminar.png', address: 'Old City', lat: 17.3616, lng: 78.4747 },
    { id: 3, name: 'Hitech City', rides: '2.5k', image: '/rider-app-assets/Hitech-City.png', address: 'Tech Hub', lat: 17.4435, lng: 78.3772 },
    { id: 4, name: 'IKEA Store', rides: '2.1k', image: '/rider-app-assets/IKEA-Store.png', address: 'Raidurg', lat: 17.4399, lng: 78.3727 }
];

interface TopPlacesProps {
    onPlaceSelect: (place: any) => void;
}

export const TopPlaces: React.FC<TopPlacesProps> = ({ onPlaceSelect }) => {
    return (
        <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white mb-4 px-1">Top Destinations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {TOP_PLACES.map((place) => (
                    <button
                        key={place.id}
                        onClick={() => onPlaceSelect(place)}
                        className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-3xl overflow-hidden transition-all group h-48 shadow-sm relative"
                    >
                        <img
                            src={place.image}
                            alt={place.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                        <div className="absolute bottom-4 left-4 text-left">
                            <p className="text-lg font-black text-white mb-0.5 leading-none">{place.name}</p>
                            <p className="text-[10px] text-white/80 font-bold uppercase tracking-wider">{place.rides} rides this week</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
