import React from 'react';
<<<<<<< HEAD

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    shape?: 'rounded' | 'pill' | 'square';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className = '', variant = 'primary', size = 'md', shape = 'rounded', isLoading, leftIcon, rightIcon, children, ...props }, ref) => {
        const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none';

        const variants = {
            primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg',
            secondary: 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg',
            outline: 'border-2 border-slate-200 bg-transparent text-slate-700 hover:bg-slate-50 hover:border-slate-300',
            ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
            danger: 'bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-lg'
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-xs',
            md: 'px-6 py-2.5 text-sm',
            lg: 'px-8 py-3.5 text-base'
        };

        const shapes = {
            rounded: 'rounded-xl',
            pill: 'rounded-full',
            square: 'rounded-none'
        };

        return (
            <button
                ref={ref}
                className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${shapes[shape]} ${className}`}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                )}
                {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
                {children}
                {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
            </button>
        );
    }
);

Button.displayName = 'Button';
=======
import { BRAND_COLORS, SPACING, BORDER_RADIUS, TRANSITIONS, TYPOGRAPHY } from '../../styles/brand-colors';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'success';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    children,
    ...props
}) => {
    return (
        <>
            <button
                className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`}
                {...props}
            >
                {children}
            </button>

            <style jsx>{`
        .btn {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          border-radius: ${BORDER_RADIUS.md};
          cursor: pointer;
          transition: all ${TRANSITIONS.normal};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: ${SPACING.xs};
          border: none;
        }

        /* Variants */
        .btn-primary {
          background: ${BRAND_COLORS.deepBlue};
          color: ${BRAND_COLORS.white};
        }

        .btn-primary:hover:not(:disabled) {
          background: ${BRAND_COLORS.deepBlueHover};
        }

        .btn-secondary {
          background: ${BRAND_COLORS.white};
          color: ${BRAND_COLORS.deepBlue};
          border: 1px solid ${BRAND_COLORS.deepBlue};
        }

        .btn-secondary:hover:not(:disabled) {
          background: ${BRAND_COLORS.lightGray};
        }

        .btn-success {
          background: ${BRAND_COLORS.tealGreen};
          color: ${BRAND_COLORS.white};
        }

        .btn-success:hover:not(:disabled) {
          background: ${BRAND_COLORS.tealGreenHover};
        }

        /* Sizes */
        .btn-sm {
          padding: ${SPACING.xs} ${SPACING.md};
          font-size: ${TYPOGRAPHY.bodySmall.size};
        }

        .btn-md {
          padding: ${SPACING.sm} ${SPACING.lg};
          font-size: ${TYPOGRAPHY.body.size};
        }

        .btn-lg {
          padding: ${SPACING.md} ${SPACING.xl};
          font-size: ${TYPOGRAPHY.body.size};
        }

        /* Full width */
        .btn-full {
          width: 100%;
        }

        /* Hover effect */
        .btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
        </>
    );
};
>>>>>>> origin/feature/all-ui-updates
