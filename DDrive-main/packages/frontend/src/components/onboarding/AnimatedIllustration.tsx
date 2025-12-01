import React from 'react';

export const AnimatedIllustration: React.FC = () => {
    return (
        <div className="w-64 h-64 mx-auto relative">
            <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Background Circle */}
                <circle cx="100" cy="100" r="80" fill="#eff6ff" className="animate-pulse" />

                {/* Central Gear/Cog */}
                <g transform="translate(100, 100)">
                    <g className="animate-spin-slow">
                        <path d="M-25,-5 L-35,-5 L-35,-15 L-25,-15 L-25,-25 L-15,-25 L-15,-35 L-5,-35 L-5,-25 L5,-25 L5,-35 L15,-35 L15,-25 L25,-25 L25,-15 L35,-15 L35,-5 L25,-5 L25,5 L35,5 L35,15 L25,15 L25,25 L15,25 L15,35 L5,35 L5,25 L-5,25 L-5,35 L-15,35 L-15,25 L-25,25 L-25,15 L-35,15 L-35,5 L-25,5 Z" fill="#3b82f6" />
                        <circle r="10" fill="#eff6ff" />
                    </g>
                </g>

                {/* Floating Elements */}
                <circle cx="150" cy="60" r="8" fill="#10b981" className="animate-bounce-slow" style={{ animationDelay: '0.2s' }} />
                <circle cx="50" cy="140" r="6" fill="#f59e0b" className="animate-bounce-slow" style={{ animationDelay: '0.5s' }} />
                <rect x="140" y="130" width="15" height="15" rx="4" fill="#6366f1" className="animate-bounce-slow" style={{ animationDelay: '0.8s' }} />

                {/* Connecting Lines */}
                <path d="M 100 100 L 150 60" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />
                <path d="M 100 100 L 50 140" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />
            </svg>
        </div>
    );
};
