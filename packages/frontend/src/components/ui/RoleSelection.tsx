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
            <h2 className="text-2xl font-bold mb-2 text-center text-slate-800">
                {mode === 'login' ? 'Welcome Back' : 'Get Started'}
            </h2>
            <p className="text-sm mb-8 text-center text-slate-500">
                Select your role to continue
            </p>

            <div className="grid grid-cols-1 gap-4 mb-8">
                {roles.map((role) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.id;

                    return (
                        <button
                            key={role.id}
                            onClick={() => onRoleSelect(role.id)}
                            className={`relative p-5 rounded-xl border-2 text-left transition-all duration-200 group flex items-center gap-4 ${isSelected
                                    ? `${role.activeClass} shadow-md`
                                    : 'border-slate-100 bg-white hover:border-slate-300 hover:shadow-sm'
                                }`}
                        >
                            <div className={`p-3 rounded-lg ${role.iconBg} shadow-sm transition-colors`}>
                                <Icon size={24} className={role.iconColor} />
                            </div>

                            <div className="flex-1">
                                <h3 className={`font-bold text-lg ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                                    {role.label}
                                </h3>
                                <p className={`text-sm ${isSelected ? 'text-slate-600' : 'text-slate-500'}`}>
                                    {role.description}
                                </p>
                            </div>

                            {isSelected && (
                                <div className={`absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center ${role.checkBg} text-white animate-in zoom-in duration-300`}>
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
                className="w-full py-4 text-base font-semibold shadow-lg shadow-blue-500/20"
                variant={selectedRole === 'driver' ? 'success' : 'primary'}
            >
                Continue
            </Button>
        </div>
    );
};
