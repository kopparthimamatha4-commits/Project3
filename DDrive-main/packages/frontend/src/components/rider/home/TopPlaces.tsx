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
        id: 'hitech',
        name: 'Hitech City',
        image: 'https://images.unsplash.com/photo-1605218427368-35b86558bd05?q=80&w=600',
        lat: 17.4435,
        lng: 78.3772,
        address: 'Cyber Towers, Hyderabad'
    },
    {
        id: 'jubilee',
        name: 'Jubilee Hills',
        image: 'https://images.unsplash.com/photo-1623492701902-47dc207df5b5?q=80&w=600',
        lat: 17.4326,
        lng: 78.4071,
        address: 'Premium Residential, Hyderabad'
    },
    {
        id: 'financial',
        name: 'Financial District',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600',
        lat: 17.4107,
        lng: 78.3392,
        address: 'Gachibowli, Hyderabad'
    },
    {
        id: 'banjara',
        name: 'Banjara Hills',
        image: 'https://images.unsplash.com/photo-1517409405607-42283995f573?q=80&w=600',
        lat: 17.4138,
        lng: 78.4419,
        address: 'Luxury Shopping, Hyderabad'
    },
    {
        id: 'gachibowli',
        name: 'Gachibowli',
        image: 'https://images.unsplash.com/photo-1545642412-f77c229ec12d?q=80&w=600',
        lat: 17.4401,
        lng: 78.3489,
        address: 'Sports Village, Hyderabad'
    },
    {
        id: 'kphb',
        name: 'KPHB',
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?q=80&w=600',
        lat: 17.4933,
        lng: 78.4017,
        address: 'Kukatpally Housing Board'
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
