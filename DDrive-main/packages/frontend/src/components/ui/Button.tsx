import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    shape?: 'rounded' | 'pill';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', shape = 'rounded', className = '', disabled, children, ...props }) => {

    // WCAG-compliant contrast updated + Smooth Animations
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95";

    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                // Keeping the refined blue from HEAD as it matches the latest Landing Page refinements
                return 'bg-blue-700 text-white hover:bg-blue-800 shadow-md hover:shadow-lg border border-transparent focus:ring-blue-700';
            case 'secondary':
                return 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-600 active:bg-emerald-800 border border-transparent';
            case 'outline':
                // Primary blue border, white bg from HEAD
                return 'bg-white text-blue-700 border-2 border-blue-700 hover:bg-blue-50 focus:ring-blue-700 shadow-sm';
            case 'ghost':
                // Restoring the ghost style from remote but with better contrast
                return 'bg-transparent text-[#2D4A53] hover:bg-slate-50 focus:ring-slate-200 active:bg-slate-100 border border-transparent';
            case 'danger':
                return 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600 active:bg-red-800 border border-transparent';
            default:
                return 'bg-blue-700 text-white hover:bg-blue-800 border border-transparent';
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'sm':
                return 'h-8 px-4 text-xs';
            case 'lg':
                return 'h-12 px-8 text-lg';
            default:
                return 'h-10 px-6 text-sm';
        }
    };

    const getShapeStyles = () => {
        return shape === 'pill' ? 'rounded-full' : 'rounded-lg';
    };


    return (
        <button
            className={`${baseStyles} ${getVariantStyles()} ${getSizeStyles()} ${getShapeStyles()} ${className}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};
