import React from 'react';
import { Button } from './Button';

export type UserRole = 'rider' | 'driver' | 'admin';

interface RoleSelectionProps {
    onRoleSelect: (role: UserRole) => void;
    selectedRole?: UserRole;
    mode: 'login' | 'signup';
}

const roles = [
    {
        id: 'rider' as UserRole,
        label: 'Rider',
        description: 'Book rides and travel comfortably',
        image: '/Rider-Illustraion-removebg-preview.png'
    },
    {
        id: 'driver' as UserRole,
        label: 'Driver',
        description: 'Drive and earn money',
        image: '/Driver-illustration-removebg-preview.png'
    },
    {
        id: 'admin' as UserRole,
        label: 'Admin',
        description: 'Manage the platform',
        image: '/Admin-illustration-removebg-preview.png'
    }
];

export const RoleSelection: React.FC<RoleSelectionProps> = ({
    onRoleSelect,
    selectedRole,
    mode
}) => {
    return (
        <div className="w-full">
            <h2
                className="text-2xl font-semibold mb-2 text-center"
                style={{ color: '#1A3A86' }}
            >
                {mode === 'login' ? 'Login as' : 'Sign Up as'}
            </h2>
            <p
                className="text-sm mb-6 text-center"
                style={{ color: '#333333' }}
            >
                Select your role to continue
            </p>

            <div className="grid grid-cols-1 gap-4 mb-6">
                {roles.map((role) => (
                    <button
                        key={role.id}
                        onClick={() => onRoleSelect(role.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${selectedRole === role.id
                                ? 'shadow-md'
                                : 'hover:shadow-sm'
                            }`}
                        style={{
                            borderColor: selectedRole === role.id ? '#1A3A86' : '#E5E5E5',
                            backgroundColor: selectedRole === role.id ? '#F0F4FF' : '#FFFFFF'
                        }}
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={role.image}
                                alt={role.label}
                                className="w-16 h-16 object-contain"
                            />
                            <div className="flex-1">
                                <h3
                                    className="font-semibold mb-1"
                                    style={{ color: '#1A3A86' }}
                                >
                                    {role.label}
                                </h3>
                                <p
                                    className="text-xs"
                                    style={{ color: '#333333' }}
                                >
                                    {role.description}
                                </p>
                            </div>
                            {selectedRole === role.id && (
                                <div
                                    className="w-5 h-5 rounded-full flex items-center justify-center"
                                    style={{ backgroundColor: '#1A3A86' }}
                                >
                                    <svg
                                        className="w-3 h-3 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            )}
                        </div>
                    </button>
                ))}
            </div>

            <Button
                variant="primary"
                className="w-full"
                onClick={() => selectedRole && onRoleSelect(selectedRole)}
                disabled={!selectedRole}
            >
                Continue
            </Button>
        </div>
    );
};

