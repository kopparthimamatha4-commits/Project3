import React, { useEffect, useState } from 'react';
import { FaCar, FaMapMarkerAlt } from 'react-icons/fa';

interface MobileSearchingProps {
    onDriverMatched: () => void;
}

export const MobileSearching: React.FC<MobileSearchingProps> = ({ onDriverMatched }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onDriverMatched, 500);
                    return 100;
                }
                return prev + 1; // 3-4 seconds total
            });
        }, 30);
        return () => clearInterval(interval);
    }, [onDriverMatched]);

    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] bg-white pb-20 px-6">
            <div className="relative mb-8">
                {/* Pulse Ring */}
                <div className="absolute inset-0 bg-blue-50 rounded-full animate-ping opacity-75 md:scale-150"></div>

                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center relative z-10">
                    <FaCar size={32} className="text-blue-600 animate-bounce" />
                </div>
            </div>

            <h2 className="text-lg font-bold text-slate-900 mb-2">Finding nearby drivers</h2>
            <p className="text-xs text-slate-400 text-center max-w-[200px] mb-8">
                Connecting you with top-rated drivers nearby...
            </p>

            {/* Progress Bar */}
            <div className="w-full max-w-[200px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className="h-full bg-slate-900 rounded-full transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>

            <button className="mt-8 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider">
                Cancel Request
            </button>
        </div>
    );
};
