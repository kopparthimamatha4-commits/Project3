import React from 'react';

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

export const TrendingUpIcon: React.FC<IconProps> = ({
    size = 24,
    color = 'currentColor',
    className = ''
}) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
    </svg>
);
