import React from 'react';

interface MapViewProps {
    lat: number;
    lng: number;
    zoom?: number;
    className?: string;
}

const MockMap = () => {
    return (
        <div className="relative w-full h-full bg-[#F3F4F6] overflow-hidden">
            {/* OpenStreetMap Embed */}
            <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-122.50,37.70,-122.35,37.82&amp;layer=mapnik"
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'grayscale(0.1)' }}
            ></iframe>

            {/* Current Location Marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                {/* Tooltip Label */}
                <div className="mb-2 px-3 py-1 bg-deep-blue text-white text-xs font-bold rounded-full shadow-lg whitespace-nowrap animate-bounce">
                    You are here
                </div>

                {/* Marker Dot */}
                <div className="relative flex items-center justify-center">
                    <div className="w-6 h-6 bg-deep-blue rounded-full border-[4px] border-white shadow-xl z-20 relative"></div>
                    <div className="absolute w-20 h-20 bg-deep-blue/30 rounded-full animate-ping"></div>
                    <div className="absolute w-40 h-40 bg-deep-blue/10 rounded-full"></div>
                </div>
            </div>

            {/* Mock Map Controls */}
            <div className="absolute bottom-8 right-6 flex flex-col gap-3">
                <button className="w-10 h-10 bg-white rounded-xl shadow-brand hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-deep-blue transition-all active:scale-95">
                    <span className="text-2xl font-light leading-none mb-1">+</span>
                </button>
                <button className="w-10 h-10 bg-white rounded-xl shadow-brand hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-deep-blue transition-all active:scale-95">
                    <span className="text-2xl font-light leading-none mb-1">−</span>
                </button>
            </div>

            {/* Attribution/Label */}
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm border border-gray-100">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">OpenStreetMap View</span>
            </div>
        </div>
    );
};

const MapView: React.FC<MapViewProps> = ({ lat, lng, zoom = 14, className = '' }) => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (apiKey) {
        return (
            <div className={`overflow-hidden rounded-md ${className}`}>
                <iframe
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps/embed/v1/view?key=${apiKey}&center=${lat},${lng}&zoom=${zoom}&maptype=roadmap`}
                />
            </div>
        );
    }

    return (
        <div className={`w-full h-full ${className}`}>
            <MockMap />
        </div>
    );
};

export default MapView;
