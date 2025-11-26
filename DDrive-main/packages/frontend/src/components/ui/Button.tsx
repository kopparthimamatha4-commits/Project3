import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', disabled, ...props }) => {
    const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const getVariantStyles = () => {
        if (disabled) {
            return 'bg-gray-300 text-gray-500 cursor-not-allowed';
        }
        
        switch (variant) {
            case 'primary':
                return 'text-white hover:opacity-90 active:opacity-80';
            case 'secondary':
                return 'text-white hover:opacity-90 active:opacity-80';
            case 'outline':
                return 'bg-white hover:bg-gray-50 active:bg-gray-100';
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
            case 'outline':
                return '#FFFFFF';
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
        return '#FFFFFF';
    };

    const getFocusRingColor = () => {
        if (disabled) return 'transparent';
        switch (variant) {
            case 'primary':
                return '#1A3A86';
            case 'secondary':
                return '#20B59A';
            case 'outline':
                return '#333333';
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
