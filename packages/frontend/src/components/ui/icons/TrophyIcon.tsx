import React from 'react';

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

export const TrophyIcon: React.FC<IconProps> = ({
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
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10" />
        <path d="M17 4v8a5 5 0 0 1-10 0V4" />
        <path d="M7 4H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2" />
        <path d="M17 4h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
    </svg>
);
