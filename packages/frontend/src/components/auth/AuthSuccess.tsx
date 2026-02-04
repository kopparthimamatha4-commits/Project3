import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface AuthSuccessProps {
    message: string;
    subMessage?: string;
    duration?: number; // Duration in seconds
}

export const AuthSuccess: React.FC<AuthSuccessProps> = ({ message, subMessage, duration = 5 }) => {
    const [showCheck, setShowCheck] = useState(false);
    const [timeLeft, setTimeLeft] = useState(duration);

    useEffect(() => {
        console.log('[AuthSuccess] Mounted');
        // Delay checkmark animation slightly for better effect
        const timer = setTimeout(() => setShowCheck(true), 200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        // Countdown timer
        if (timeLeft <= 0) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timeLeft]);

    return (
        <div className="flex flex-col items-center justify-center py-8 px-4 text-center h-full min-h-[400px]">
            {/* Animated Success Checkmark - Clean Design */}
            <div className="relative mb-8">
                <div className={`transition-all duration-700 ease-out cubic-bezier(0.34, 1.56, 0.64, 1) ${showCheck ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                    <Check size={96} className="text-emerald-500 stroke-[3] drop-shadow-sm" strokeLinecap="round" strokeLinejoin="round" />
                </div>
            </div>

            {/* Success message */}
            <h2 className="text-3xl font-bold text-slate-800 mb-3 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                {message}
            </h2>

            {subMessage && (
                <p className="text-slate-600 font-medium text-base animate-in fade-in slide-in-from-bottom-2 duration-700 delay-500 mb-6">
                    {subMessage}
                </p>
            )}

            {/* Countdown Text */}
            <p className="text-slate-500 text-sm font-medium animate-in fade-in duration-700 delay-700">
                Redirecting in <span className="text-emerald-600 font-bold text-lg mx-1">{timeLeft}</span> seconds...
            </p>

            {/* Loading bar */}
            <div className="mt-4 w-64 max-w-full animate-in fade-in duration-700 delay-700">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                    <div
                        className="h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-green-500 rounded-full"
                        style={{
                            width: `${(timeLeft / duration) * 100}%`,
                            transition: 'width 1s linear'
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
};
