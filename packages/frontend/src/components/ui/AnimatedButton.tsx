import React from 'react';
interface AnimatedButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    text: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icon: any;
    onClick?: () => void;
    className?: string;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({ text, icon: Icon, onClick, className = '' }) => {
    return (
        <div
            className={`relative w-[140px] h-[36px] cursor-pointer flex items-center border border-[#1A3A86] bg-[#1A3A86] overflow-hidden group rounded-md ${className}`}
            onClick={onClick}
        >
            <span className="text-white font-semibold text-xs ml-4 translate-x-2 transition-all duration-300 group-hover:text-transparent group-hover:translate-x-full">
                {text}
            </span>
            <span className="absolute right-0 top-0 h-full w-[36px] bg-[#1A3A86] flex items-center justify-center transition-all duration-300 group-hover:w-full group-hover:translate-x-0 z-10">
                <Icon size={18} className="text-white" />
            </span>
        </div>
    );
};
