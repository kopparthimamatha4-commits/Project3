import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

interface Place {
    id: string;
    name: string;
    image: string;
    lat: number;
    lng: number;
    address: string;
}

const TOP_PLACES: Place[] = [
    {
        id: 'airport',
        name: 'RGIA Airport',
        image: '/rider-app-assets/RGIA-Hyderabad.png',
        lat: 17.2403,
        lng: 78.4294,
        address: 'Shamshabad, Hyderabad'
    },
    {
        id: 'charminar',
        name: 'Charminar',
        image: '/rider-app-assets/Charminar.png',
        lat: 17.3616,
        lng: 78.4747,
        address: 'Old City, Hyderabad'
    },
    {
        id: 'hitech',
        name: 'Hitech City',
        image: '/rider-app-assets/Hitech-City.png',
        lat: 17.4435,
        lng: 78.3772,
        address: 'Tech Hub'
    },
    {
        id: 'ikea',
        name: 'IKEA Store',
        image: '/rider-app-assets/IKEA-Store.png',
        lat: 17.4375,
        lng: 78.3725,
        address: 'Raidurg, Hyderabad'
    }
];

interface TopPlacesProps {
    onPlaceSelect: (place: { name: string, lat: number, lng: number, address: string }) => void;
}

export const TopPlaces: React.FC<TopPlacesProps> = ({ onPlaceSelect }) => {
    return (
        <section className="px-4 py-4 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">Top Destinations</h2>
                <button className="text-sm font-bold text-[#2D4A53] dark:text-teal-400 hover:underline">View All</button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {TOP_PLACES.map((place) => (
                    <button
                        key={place.id}
                        onClick={() => onPlaceSelect({ name: place.name, lat: place.lat, lng: place.lng, address: place.address })}
                        className="group relative h-48 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 rounded-lg md:rounded-xl"
                    >
                        {/* Background Image */}
                        <div className="absolute inset-0 bg-slate-200 dark:bg-slate-900">
                            <img
                                src={place.image}
                                alt={place.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-left z-10">
                            <h3 className="text-white font-bold text-lg mb-0.5 group-hover:text-[#5AB4A7] dark:group-hover:text-teal-400 transition-colors">{place.name}</h3>
                            <p className="text-slate-300 text-xs font-medium truncate">{place.address}</p>
                        </div>

                        {/* Hover Action */}
                        <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 rounded-full">
                            <ArrowRight size={16} />
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
};
