import React from 'react';

interface ThemeToggleIconProps {
    isDark: boolean;
    className?: string;
    size?: number;
}

export const ThemeToggleIcon: React.FC<ThemeToggleIconProps> = ({ isDark, className = '', size = 24 }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${className} overflow-visible transition-colors duration-500`}
        >
            <defs>
                <mask id="moon-mask">
                    <rect x="0" y="0" width="100%" height="100%" fill="white" />
                    <circle
                        cx="24"
                        cy="10"
                        r="6"
                        fill="black"
                        className="transition-all duration-500 ease-[cubic-bezier(0,0,0.2,1)]"
                        style={{
                            cx: isDark ? '17' : '24',
                            cy: isDark ? '9' : '9',
                            // In light mode, mask stays out of way. In dark mode, it cuts the sun.
                            // Actually, standard moon: mask comes from top-right.
                        }}
                    />
                </mask>
            </defs>

            {/* Sun/Moon Central Body */}
            <circle
                cx="12"
                cy="12"
                r={isDark ? '9' : '5'}
                mask="url(#moon-mask)"
                fill="currentColor"
                stroke="none" // We use fill for smooth moon shape, stroke might look weird with mask
                className="transition-all duration-500 ease-[cubic-bezier(0,0,0.2,1)] origin-center"
            />

            {/* Sun Rays - Only visible in Light Mode */}
            <g
                className="transition-all duration-500 ease-[cubic-bezier(0,0,0.2,1)] origin-center"
                style={{
                    opacity: isDark ? 0 : 1,
                    transform: isDark ? 'rotate(-90deg) scale(0.5)' : 'rotate(0deg) scale(1)',
                }}
                stroke="currentColor"
            >
                <path d="M12 1v2" />
                <path d="M12 21v2" />
                <path d="M4.22 4.22l1.42 1.42" />
                <path d="M18.36 18.36l1.42 1.42" />
                <path d="M1 12h2" />
                <path d="M21 12h2" />
                <path d="M4.22 19.78l1.42-1.42" />
                <path d="M18.36 5.64l1.42-1.42" />
            </g>
        </svg>
    );
};
