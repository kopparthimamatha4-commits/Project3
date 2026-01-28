import React from 'react';

export const FadeIn = ({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) => (
    <div
        className={`opacity-0 animate-[fadeIn_0.6s_ease-out_forwards] ${className}`}
        style={{ animationDelay: `${delay}ms` }}
    >
        <style dangerouslySetInnerHTML={{
            __html: `
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `}} />
        {children}
    </div>
);
