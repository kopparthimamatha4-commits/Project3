import React from 'react';

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

export const CarIcon: React.FC<IconProps> = ({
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
        <path d="M5 17h14v-5H5v5z" />
        <path d="M5 12L7 7h10l2 5" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
    </svg>
);
