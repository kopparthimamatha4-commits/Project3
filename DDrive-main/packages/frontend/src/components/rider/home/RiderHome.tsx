import React from 'react';
import { QuickActionCards } from './QuickActions';
import { LocationBanner } from './LocationBanner';
import { PromoCarousel } from './PromoCarousel';
import { RecentRides } from './RecentRides';
import { TopPlaces } from './TopPlaces';

interface RiderHomeProps {
    onMenuClick: () => void;
    onProfileClick?: () => void;
    onActionClick: (action: string) => void;
    currentLocation?: string;
    onLocationClick?: () => void;
    onPlaceSelect: (place: { name: string, lat: number, lng: number, address: string }) => void;
}

export const RiderHome: React.FC<RiderHomeProps> = ({
    onMenuClick,
    onProfileClick,
    onActionClick,
    currentLocation,
    onLocationClick,
    onPlaceSelect
}) => {
    return (
        <div className="flex flex-col space-y-6">
            <div className="flex-1 space-y-6">
                <LocationBanner
                    currentLocation={currentLocation}
                    onLocationClick={onLocationClick}
                />

                <QuickActionCards onActionClick={onActionClick} />

                <TopPlaces onPlaceSelect={onPlaceSelect} />

                <PromoCarousel />

                <RecentRides />

                {/* Footer Sketch Illustration */}
                <div className="relative w-full h-48 sm:h-64 mt-8 pointer-events-none select-none overflow-hidden">
                    <div
                        className="absolute inset-x-0 bottom-0 h-full w-full bg-contain bg-bottom bg-no-repeat opacity-60 dark:opacity-20 transition-all duration-500 mix-blend-multiply dark:mix-blend-screen dark:invert"
                        style={{ backgroundImage: "url('/rider-footer.png')" }}
                    />
                    {/* Gradient Fade for seamless integration */}
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-50 to-transparent dark:from-slate-950"></div>
                </div>
            </div>
        </div>
    );
};
