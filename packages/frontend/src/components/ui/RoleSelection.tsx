import React from 'react';
import { Button } from './Button';
import { Car, User, Check } from 'lucide-react';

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
        icon: User,
        image: '/Rider-Selection.png',
        activeClass: 'border-blue-600 bg-blue-50',
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-600',
        checkBg: 'bg-blue-600'
    },
    {
        id: 'driver' as UserRole,
        label: 'Driver',
        description: 'Drive and earn money',
        icon: Car,
        image: '/Driver-selection.png',
        activeClass: 'border-emerald-600 bg-emerald-50',
        iconBg: 'bg-emerald-100',
        iconColor: 'text-emerald-600',
        checkBg: 'bg-emerald-600'
    }
];

export const RoleSelection: React.FC<RoleSelectionProps> = ({
    onRoleSelect,
    selectedRole,
    mode
}) => {
    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="grid grid-cols-2 gap-4 mb-8">
                {roles.map((role) => {
                    const isSelected = selectedRole === role.id;

                    return (
                        <button
                            key={role.id}
                            onClick={() => onRoleSelect(role.id)}
                            className={`relative p-4 rounded-2xl border-2 transition-all duration-300 group flex flex-col items-center justify-center gap-3 bg-white 
                                ${isSelected
                                    ? `${role.activeClass} shadow-lg scale-105 ring-0`
                                    : `border-slate-200 hover:scale-105 hover:shadow-lg ${role.id === 'driver' ? 'hover:bg-green-50 hover:border-emerald-800' : 'hover:bg-blue-50 hover:border-blue-800'}`
                                }`}
                        >
                            <div className={`relative w-24 h-24 mb-2 transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110'}`}>
                                <img
                                    src={role.image}
                                    alt={role.label}
                                    className="w-full h-full object-contain drop-shadow-md"
                                />
                            </div>

                            <div className="text-center">
                                <h3 className={`font-bold text-lg ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                                    {role.label}
                                </h3>
                            </div>

                            {isSelected && (
                                <div className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center ${role.checkBg} text-white animate-in zoom-in duration-300 shadow-sm`}>
                                    <Check size={14} strokeWidth={3} />
                                </div>
                            )}
                        </button>
                    )
                })}
            </div>

            <Button
                disabled={!selectedRole}
                onClick={() => selectedRole && onRoleSelect(selectedRole)}
                variant="primary"
                className={`w-full py-3.5 text-base font-bold tracking-wide shadow-lg hover:shadow-xl transition-all rounded-xl ${selectedRole === 'driver' ? 'shadow-emerald-500/25 bg-emerald-600 hover:bg-emerald-700' : 'shadow-blue-500/25'}`}
            >
                Continue
            </Button>
        </div>
    );
};
