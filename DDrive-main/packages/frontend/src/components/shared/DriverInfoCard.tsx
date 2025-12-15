import React from 'react';
import { UserInfoCard } from './UserInfoCard';

interface DriverInfoCardProps {
    driver: {
        name: string;
        image?: string;
        rating?: number;
        vehicleModel?: string;
        vehicleNumber?: string;
    };
    onCall?: () => void;
    onMessage?: () => void;
    className?: string;
}

/**
 * DriverInfoCard
 * A wrapper around UserInfoCard specifically tailored for Driver display.
 * Adapt this if driver-specific props diverge significantly from generic User props.
 */
export const DriverInfoCard: React.FC<DriverInfoCardProps> = ({
    driver,
    onCall,
    onMessage,
    className = ''
}) => {
    return (
        <UserInfoCard
            name={driver.name}
            image={driver.image}
            subtitle={driver.vehicleModel}
            rating={driver.rating}
            showContactActions={!!(onCall || onMessage)}
            onCall={onCall}
            onMessage={onMessage}
            className={className}
        />
    );
};
