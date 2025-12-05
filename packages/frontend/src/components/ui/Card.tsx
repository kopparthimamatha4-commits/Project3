import React from 'react';
import { BRAND_COLORS, BORDER_RADIUS, SHADOWS, TRANSITIONS, SPACING } from '../../styles/brand-colors';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'interactive';
}

export const Card: React.FC<CardProps> = ({
  children,
  onClick,
  className = '',
  variant = 'default'
}) => {
  const isInteractive = variant === 'interactive' || !!onClick;

  return (
    <>
      <div
        className={`card ${isInteractive ? 'interactive' : ''} ${className}`}
        onClick={onClick}
        role={isInteractive ? 'button' : undefined}
        tabIndex={isInteractive ? 0 : undefined}
      >
        {children}
      </div>

      <style jsx>{`
        .card {
          background: ${BRAND_COLORS.white};
          border-radius: ${BORDER_RADIUS.md};
          box-shadow: ${SHADOWS.card};
          border: 1px solid ${BRAND_COLORS.border};
          padding: ${SPACING.lg};
          transition: all ${TRANSITIONS.normal};
          font-family: 'Inter', sans-serif;
        }

        .card.interactive {
          cursor: pointer;
        }

        .card.interactive:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
        }

        .card.interactive:active {
          transform: translateY(0);
        }
      `}</style>
    </>
  );
};
