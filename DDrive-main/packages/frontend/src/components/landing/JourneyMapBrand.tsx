import React from 'react';
import { MapPin, Navigation, Car } from 'lucide-react';

interface JourneyMapBrandProps {
    pickupLabel?: string;
    dropoffLabel?: string;
    connectingText?: string;
    brandColor?: string;
}

const JourneyMapBrand: React.FC<JourneyMapBrandProps> = ({
    pickupLabel = "Pickup",
    dropoffLabel = "Dropoff",
    connectingText = "VIA",
    brandColor = "text-blue-600"
}) => {
    return (
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 w-full max-w-4xl mx-auto p-6">
            {/* Pickup Point */}
            <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <Navigation className={`w-6 h-6 ${brandColor}`} fill="currentColor" />
                </div>
                <span className="text-white font-medium text-sm md:text-base">{pickupLabel}</span>
            </div>

            {/* Connecting Line & Brand */}
            <div className="flex-1 flex items-center justify-center min-w-[200px] relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-dashed border-white/40"></div>
                </div>
                <div className="relative z-10 bg-white px-4 py-1 rounded-full shadow-md flex items-center gap-2">
                    <Car className={`w-4 h-4 ${brandColor}`} />
                    <span className={`text-xs font-bold ${brandColor} tracking-wider`}>{connectingText}</span>
                </div>
            </div>

            {/* Dropoff Point */}
            <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <MapPin className={`w-6 h-6 ${brandColor}`} fill="currentColor" />
                </div>
                <span className="text-white font-medium text-sm md:text-base">{dropoffLabel}</span>
            </div>
        </div>
    );
};

export default JourneyMapBrand;
