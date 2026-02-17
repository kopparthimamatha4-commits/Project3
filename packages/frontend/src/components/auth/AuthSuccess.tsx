import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface AuthSuccessProps {
    message: string;
    subMessage?: string;
    duration?: number; // Duration in seconds
    onComplete?: () => void;
}

export const AuthSuccess: React.FC<AuthSuccessProps> = ({ message, subMessage, duration = 2, onComplete }) => {
    const [showCheck, setShowCheck] = useState(false);

    // We use a finer-grained progress for smoother animation, but display integers for text
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animate checkmark in
        const timer = setTimeout(() => setShowCheck(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const startTime = Date.now();
        const durationMs = duration * 1000;

        const updateProgress = () => {
            const now = Date.now();
            const elapsed = now - startTime;
            const newProgress = Math.min((elapsed / durationMs) * 100, 100);

            setProgress(newProgress);

            if (elapsed >= durationMs) {
                if (onComplete) onComplete();
            } else {
                requestAnimationFrame(updateProgress);
            }
        };

        const animationId = requestAnimationFrame(updateProgress);

        return () => cancelAnimationFrame(animationId);
    }, [duration]); // Removed onComplete from dependency to avoid re-triggering logic if function reference changes

    return (
        <div className="flex flex-col items-center justify-center py-8 px-4 text-center h-full min-h-[400px]">
            {/* Animated Success Checkmark */}
            <div className="relative mb-8">
                <div className={`transition-all duration-700 ease-out cubic-bezier(0.34, 1.56, 0.64, 1) ${showCheck ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                    <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mb-4 mx-auto">
                        <Check size={48} className="text-emerald-600 stroke-[3]" />
                    </div>
                </div>
            </div>

            {/* Success message */}
            <h2 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 fill-mode-forwards opacity-0" style={{ animationFillMode: 'forwards' }}>
                {message}
            </h2>

            {subMessage && (
                <p className="text-slate-600 font-medium text-base animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-forwards opacity-0" style={{ animationFillMode: 'forwards' }}>
                    {subMessage}
                </p>
            )}

            {/* Simple Loading Bar */}
            <div className="mt-8 w-48 max-w-full animate-in fade-in duration-700 delay-500 fill-mode-forwards opacity-0" style={{ animationFillMode: 'forwards' }}>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-75 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="text-slate-400 text-xs mt-2 font-medium">Redirecting...</p>
            </div>
        </div>
    );
};
