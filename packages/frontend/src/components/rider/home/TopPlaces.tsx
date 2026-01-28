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
        <div className="p-6 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Top Places in Hyderabad</h2>
            <div className="grid grid-cols-4 gap-4">
                {TOP_PLACES.map((place) => (
                    <button
                        key={place.id}
                        onClick={() => onPlaceSelect(place)}
                        className="group relative h-32 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all w-full text-left"
                    >
                        <img
                            src={place.image}
                            alt={place.name}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                        <div className="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black/80 to-transparent">
                            <p className="text-sm font-bold text-white text-left pl-1">{place.name}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
