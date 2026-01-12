import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', className = '', disabled, children, ...props }) => {

    // WCAG-compliant contrast updated
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return 'bg-[#2D4A53] text-white hover:bg-[#233b41] focus:ring-[#2D4A53] active:scale-[0.98] border border-transparent shadow-sm';
            case 'secondary':
                return 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-600 active:bg-emerald-800 border border-transparent';
            case 'outline':
                return 'bg-white text-[#2D4A53] border border-slate-200 hover:bg-slate-50 focus:ring-slate-200 active:bg-slate-100';
            case 'ghost':
                // Updated text-slate-600 for better contrast on white (WCAG AA)
                return 'bg-transparent text-[#2D4A53] hover:bg-slate-50 focus:ring-slate-200 active:bg-slate-100 border border-transparent';
            case 'danger':
                return 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600 active:bg-red-800 border border-transparent';
            default:
                return 'bg-[#2D4A53] text-white hover:bg-[#233b41] border border-transparent';
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'sm':
                return 'h-8 px-3 text-xs';
            case 'lg':
                return 'h-12 px-8 text-lg';
            default:
                return 'h-10 px-4 text-sm';
        }
    };


    return (
        <button
            className={`${baseStyles} ${getVariantStyles()} ${getSizeStyles()} ${className}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

