import React from 'react';

interface IconProps {
    name: string;
    className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = '' }) => {
    // This is a placeholder. In a real app, you'd likely use lucide-react or similar
    return (
        <span className={`material-icons ${className}`}>{name}</span>
    );
};
