import React from 'react';
import { Button } from '@/components/ui/Button';
import { Car, User, Shield } from 'lucide-react';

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
        color: 'text-blue-600',
        bg: 'bg-blue-50 dark:bg-blue-900/20',
        border: 'peer-checked:border-blue-600'
    },
    {
        id: 'driver' as UserRole,
        label: 'Driver',
        description: 'Drive and earn money',
        icon: Car,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50 dark:bg-emerald-900/20',
        border: 'peer-checked:border-emerald-600'
    },
    {
        id: 'admin' as UserRole,
        label: 'Admin',
        description: 'Manage the platform',
        icon: Shield,
        color: 'text-purple-600',
        bg: 'bg-purple-50 dark:bg-purple-900/20',
        border: 'peer-checked:border-purple-600'
    }
];

export const RoleSelection: React.FC<RoleSelectionProps> = ({
    onRoleSelect,
    selectedRole,
    mode
}) => {
    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold mb-2 text-center text-slate-900 dark:text-white">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-sm mb-8 text-center text-slate-500 dark:text-slate-400">
                {mode === 'login' ? 'Select your role to login' : 'Choose how you want to join'}
            </p>

            <div className="grid grid-cols-1 gap-4 mb-8">
                {roles.map((role) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.id;

                    // Dynamic styling based on role
                    const activeBorder = role.id === 'driver' ? 'border-emerald-600' : role.id === 'admin' ? 'border-purple-600' : 'border-blue-600';
                    const activeBg = role.id === 'driver' ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : role.id === 'admin' ? 'bg-purple-50/50 dark:bg-purple-900/10' : 'bg-blue-50/50 dark:bg-blue-900/10';
                    const activeText = role.id === 'driver' ? 'text-emerald-900 dark:text-emerald-400' : role.id === 'admin' ? 'text-purple-900 dark:text-purple-400' : 'text-blue-900 dark:text-blue-400';
                    const hoverBorder = role.id === 'driver' ? 'hover:border-emerald-200 dark:hover:border-emerald-800' : role.id === 'admin' ? 'hover:border-purple-200 dark:hover:border-purple-800' : 'hover:border-blue-200 dark:hover:border-blue-800';
                    const activeCircle = role.id === 'driver' ? 'border-emerald-600 bg-emerald-600' : role.id === 'admin' ? 'border-purple-600 bg-purple-600' : 'border-blue-600 bg-blue-600';

                    return (
                        <button
                            key={role.id}
                            onClick={() => onRoleSelect(role.id)}
                            className={`
                                relative p-4 rounded-xl border-2 transition-all duration-200 text-left group
                                ${isSelected
                                    ? `${activeBorder} ${activeBg} shadow-md transform scale-[1.02]`
                                    : `border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 ${hoverBorder} hover:bg-slate-50 dark:hover:bg-slate-800/50`
                                }
                            `}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${role.bg}`}>
                                    <Icon size={28} className={role.color} />
                                </div>

                                <div className="flex-1">
                                    <h3 className={`font-bold mb-0.5 text-lg ${isSelected ? activeText : 'text-slate-900 dark:text-white'}`}>
                                        {role.label}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {role.description}
                                    </p>
                                </div>

                                <div className={`
                                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                                    ${isSelected
                                        ? `${activeCircle} text-white`
                                        : 'border-slate-200 dark:border-slate-700'
                                    }
                                `}>
                                    {isSelected && (
                                        <div className="w-2.5 h-2.5 bg-white rounded-full" />
                                    )}
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

