import React from 'react';
import { UserRole } from '../shared/RoleSelection';

interface AnimatedAuthLinesProps {
    role?: UserRole;
}

export const AnimatedAuthLines: React.FC<AnimatedAuthLinesProps> = ({ role = 'rider' }) => {
    // Determine colors based on role
    // Rider: Blue theme
    // Driver: Emerald/Green theme
    // Admin: Purple theme
    // We want a subtle, premium gradient effect for the lines.

    const getColorClass = () => {
        switch (role) {
            case 'driver':
                return 'from-emerald-400 via-emerald-500 to-transparent';
            case 'admin':
                return 'from-purple-400 via-purple-500 to-transparent';
            default: // rider
                return 'from-blue-400 via-blue-500 to-transparent';
        }
    };

    const colorClass = getColorClass();

    return (
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 flex justify-between pointer-events-none z-0 px-4 sm:px-0">
            {/* Left Line */}
            <div className="h-[1px] w-1/4 sm:w-1/3 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-r ${colorClass} opacity-40`} />
                <div className={`absolute inset-0 bg-gradient-to-r ${colorClass} animate-pulse-slow`} />
            </div>

            {/* Spacer for Logo (Logo is ~ 150-200px wide, or flex based) */}
            {/* Instead of a fixed spacer, we just use justify-between with 2 lines. 
                 The logo sits in the middle Z-index > 0. 
                 The lines will visually "touch" the logo area if sized correctly.
             */}

            {/* Right Line */}
            <div className="h-[1px] w-1/4 sm:w-1/3 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-l ${colorClass} opacity-40`} />
                <div className={`absolute inset-0 bg-gradient-to-l ${colorClass} animate-pulse-slow`} />
            </div>
        </div>
    );
};
