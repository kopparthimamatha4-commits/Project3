import React, { useState, useEffect } from 'react';

interface TypingTitleProps {
    text: string;
    className?: string;
    typingSpeed?: number;
}

export const TypingTitle: React.FC<TypingTitleProps> = ({ text, className = '', typingSpeed = 50 }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        setDisplayedText('');
        setShowCursor(true);
        let currentIndex = 0;

        const timer = setInterval(() => {
            if (currentIndex < text.length) {
                // Use functional update correctly but don't rely on prev for index
                // Actually, relying on local currentIndex is safer for closure
                setDisplayedText(text.slice(0, currentIndex + 1));
                currentIndex++;
            } else {
                clearInterval(timer);
                setTimeout(() => setShowCursor(false), 500);
            }
        }, typingSpeed);

        return () => clearInterval(timer);
    }, [text, typingSpeed]);

    return (
        <h2 className={className}>
            {displayedText}
            {showCursor && <span className="animate-pulse ml-0.5">|</span>}
        </h2>
    );
};
