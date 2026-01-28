import React, { useState, useEffect } from 'react';

interface AnimatedNameProps {
    name: string;
    color: string;
    backgroundClass?: string;
}

export const AnimatedName: React.FC<AnimatedNameProps> = ({ name, color, backgroundClass }) => {
    const [displayedText, setDisplayedText] = useState(name);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        setDisplayedText(name);
    }, [name]);

    const startAnimation = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setDisplayedText('');
        let i = 0;

        // Typing speed: 100ms per character (slower)
        const interval = setInterval(() => {
            if (i < name.length) {
                setDisplayedText(name.slice(0, i + 1));
                i++;
            } else {
                clearInterval(interval);
                setIsAnimating(false);
            }
        }, 100);
    };

    return (
        <span
            onMouseEnter={startAnimation}
            className={`text-sm font-bold tracking-wide cursor-default select-none inline-block transition-all min-h-[1.25rem] ${backgroundClass || ''}`}
            style={{ color: color }}
        >
            {displayedText || '\u00A0'}
        </span>
    );
};
