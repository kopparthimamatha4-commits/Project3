import React from 'react';

interface RoleCardProps {
    imageSrc: string;
    title: string;
    delay?: string;
}

export const RoleCard: React.FC<RoleCardProps> = ({ imageSrc, title, delay = '0s' }) => {
    return (
        <div
            className="flex flex-col items-center gap-4 w-48"
        >
            <img
                src={imageSrc}
                alt={title}
                className="w-40 h-40 object-contain mix-blend-multiply"
            />
            <h3 className="text-xl font-medium text-slate-700">
                {title}
            </h3>
        </div>
    );
};
