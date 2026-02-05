import React from 'react';
<<<<<<< HEAD
import { LucideIcon, ChevronDown } from 'lucide-react';
=======
>>>>>>> origin/feature/all-ui-updates

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: { value: string; label: string }[];
<<<<<<< HEAD
    icon?: LucideIcon;
    error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, icon: Icon, error, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
            <div className="relative group">
                {Icon && (
                    <Icon
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors pointer-events-none"
                        size={20}
                    />
                )}
                <select
                    className={`
                        w-full px-4 py-3 rounded-xl border-2 bg-white text-slate-900 font-medium appearance-none cursor-pointer
                        focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all
                        ${Icon ? 'pl-12' : 'pl-4'}
                        ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200 hover:border-slate-300'}
                        ${className}
                    `}
                    {...props}
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
            </div>
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
=======
}

export const Select: React.FC<SelectProps> = ({ label, options, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1">
            {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
            <select
                className={`px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
                {...props}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
>>>>>>> origin/feature/all-ui-updates
        </div>
    );
};
