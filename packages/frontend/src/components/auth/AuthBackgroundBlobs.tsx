import React from 'react';
import { UserRole } from '@/components/shared/RoleSelection';

interface AuthBackgroundBlobsProps {
    role?: UserRole;
}

const AuthBackgroundBlobsComponent: React.FC<AuthBackgroundBlobsProps> = ({ role }) => {
    const getBlobColors = () => {
        switch (role) {
            case 'driver':
                return {
                    b1: 'bg-emerald-300/40',
                    b2: 'bg-teal-300/40',
                    b3: 'bg-green-300/40'
                };
            case 'admin':
                return {
                    b1: 'bg-purple-300/40',
                    b2: 'bg-fuchsia-300/40',
                    b3: 'bg-violet-300/40'
                };
            case 'rider':
                return {
                    b1: 'bg-blue-300/40',
                    b2: 'bg-sky-300/40',
                    b3: 'bg-indigo-300/40'
                };
            default:
                // Mixed/Default state - Vibrant mix representing all roles
                return {
                    b1: 'bg-blue-300/40',
                    b2: 'bg-emerald-300/40',
                    b3: 'bg-indigo-300/40'
                };
        }
    };

    const colors = getBlobColors();

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Blob 1 - Top Left */}
            <div className={`absolute top-0 -left-4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob ${colors.b1}`}></div>

            {/* Blob 2 - Top Right */}
            <div className={`absolute top-0 -right-4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 ${colors.b2}`}></div>

            {/* Blob 3 - Bottom/Center */}
            <div className={`absolute -bottom-32 left-20 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 ${colors.b3}`}></div>
        </div>
    );
};

export const AuthBackgroundBlobs = React.memo(AuthBackgroundBlobsComponent);
