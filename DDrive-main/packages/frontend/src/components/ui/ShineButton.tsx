import React from 'react';
import { cn } from '@/lib/utils';

interface ShineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    icon?: React.ReactNode;
    className?: string;
    bgColor?: string;
}

export const ShineButton: React.FC<ShineButtonProps> = ({
    text,
    icon,
    className,
    bgColor = 'bg-[#1A3A86]', // Default to brand blue
    ...props
}) => {
    return (
        <button
            className={cn(
                "group relative flex items-center justify-center gap-2",
                "h-11 px-6 rounded-full",
                "text-white font-semibold text-sm tracking-wide",
                "shadow-lg hover:shadow-xl",
                "border border-white/20 outline-none",
                "overflow-hidden transition-all duration-300 ease-in-out",
                "hover:scale-[1.02] hover:border-white/40",
                "cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
                bgColor,
                className
            )}
            {...props}
        >
            {/* Shine Effect */}
            <div className="absolute top-0 -left-[100px] w-[100px] h-full bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-60 group-hover:animate-shine" />

            <span className="relative z-10">{text}</span>

            {icon ? (
                <span className="relative z-10 w-6 h-6 transition-transform duration-300 ease-in-out group-hover:translate-x-1">
                    {icon}
                </span>
            ) : (
                <svg
                    className="relative z-10 w-6 h-6 transition-transform duration-300 ease-in-out group-hover:translate-x-1 fill-current"
                    viewBox="0 0 24 24"
                >
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z" clipRule="evenodd" />
                </svg>
            )}

            <style jsx>{`
                @keyframes shine {
                    0% { left: -100px; }
                    60% { left: 100%; }
                    100% { left: 100%; }
                }
                .group-hover\:animate-shine:hover {
                    animation: shine 1.5s ease-out infinite;
                }
                /* Tailwind doesn't support arbitrary keyframes in class names easily without config, so using style tag for specific animation */
                .group:hover .group-hover\:animate-shine {
                    animation: shine 1.5s ease-out infinite;
                }
            `}</style>
        </button>
    );
};
