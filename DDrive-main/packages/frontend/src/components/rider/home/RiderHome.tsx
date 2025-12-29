import React from 'react';
import { QuickActions } from './QuickActions';
import { LocationBanner } from './LocationBanner';
import { BookingOptions } from './BookingOptions';
import { PromoCarousel } from './PromoCarousel';
import { RecentRides } from './RecentRides';
import { TopPlaces } from './TopPlaces';
import { SafetySection } from './SafetySection';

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

                <BookingOptions onSelect={(opt) => console.log('Selected booking option:', opt)} />

                <QuickActions
                    savedPlaces={[
                        { id: 1, label: 'Home', address: 'Hitech City', lat: 0, lng: 0 },
                        { id: 2, label: 'Work', address: 'Gachibowli', lat: 0, lng: 0 }
                    ]}
                    onQuickBook={(place) => console.log(place)}
                />

                <TopPlaces onPlaceSelect={onPlaceSelect} />

                <PromoCarousel />

                <div className="space-y-1">
                    <RecentRides />
                    <SafetySection />
                </div>
            </div>
        </div>
    );
};
