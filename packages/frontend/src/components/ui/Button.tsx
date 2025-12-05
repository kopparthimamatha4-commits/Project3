import React from 'react';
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
