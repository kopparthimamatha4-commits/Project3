import React from 'react';

export const CustomClosedEyeIcon = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Main curve (Lower Eyelid style to match user image) */}
        <path d="M5 11C5 11 9 17 12 17C15 17 19 11 19 11" />

        {/* 5 Lashes radiating downwards */}
        <path d="M12 17V21" /> {/* Center */}
        <path d="M16 16L18 19" /> {/* Mid Right */}
        <path d="M19 11L21 13" /> {/* Far Right */}
        <path d="M8 16L6 19" />   {/* Mid Left */}
        <path d="M5 11L3 13" />   {/* Far Left */}
    </svg>
);
