import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', className = '', disabled, ...props }) => {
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

    const baseStyles = `rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${getSizeStyles()}`;

    const getVariantStyles = () => {
        if (disabled) {
            return 'bg-gray-300 text-gray-500 cursor-not-allowed';
        }

        switch (variant) {
            case 'primary':
                return 'text-white hover:opacity-90 active:opacity-80';
            case 'secondary':
                return 'text-white hover:opacity-90 active:opacity-80';
            case 'danger':
                return 'text-white hover:opacity-90 active:opacity-80';
            case 'outline':
                return 'bg-white hover:bg-gray-50 active:bg-gray-100';
            case 'ghost':
                return 'bg-transparent hover:bg-slate-100 active:bg-slate-200';
            default:
                return 'text-white hover:opacity-90 active:opacity-80';
        }
    };

    const getBackgroundColor = () => {
        if (disabled) return '#E5E5E5';
        switch (variant) {
            case 'primary':
                return '#1A3A86';
            case 'secondary':
                return '#20B59A';
            case 'danger':
                return '#DC2626';
            case 'outline':
                return '#FFFFFF';
            case 'ghost':
                return 'transparent';
            default:
                return '#1A3A86';
        }
    };

    const getBorderColor = () => {
        if (variant === 'outline') {
            return disabled ? '#E5E5E5' : '#333333';
        }
        return 'transparent';
    };

    const getTextColor = () => {
        if (disabled) return '#999999';
        if (variant === 'outline') return '#333333';
        if (variant === 'ghost') return '#64748b'; // slate-500
        return '#FFFFFF';
    };

    const getFocusRingColor = () => {
        if (disabled) return 'transparent';
        switch (variant) {
            case 'primary':
                return '#1A3A86';
            case 'secondary':
                return '#20B59A';
            case 'danger':
                return '#DC2626';
            case 'outline':
                return '#333333';
            case 'ghost':
                return '#64748b';
            default:
                return '#1A3A86';
        }
    };

    return (
        <button
            className={`${baseStyles} ${getVariantStyles()} ${className}`}
            style={{
                backgroundColor: getBackgroundColor(),
                borderColor: getBorderColor(),
                color: getTextColor(),
                borderWidth: variant === 'outline' ? '1px' : '0',
                borderStyle: variant === 'outline' ? 'solid' : 'none',
                boxShadow: variant === 'outline' ? 'none' : '0 2px 4px rgba(0,0,0,0.1)',
            }}
            onFocus={(e) => {
                if (!disabled) {
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${getFocusRingColor()}40`;
                }
            }}
            onBlur={(e) => {
                e.currentTarget.style.boxShadow = variant === 'outline' ? 'none' : '0 2px 4px rgba(0,0,0,0.1)';
            }}
            disabled={disabled}
            {...props}
        />
    );
};
