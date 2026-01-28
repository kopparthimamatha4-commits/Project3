
import React, { useEffect } from 'react';
import { ThumbsUp } from 'lucide-react';

interface FeedbackSubmittedScreenProps {
    onClose: () => void;
}

export const FeedbackSubmittedScreen: React.FC<FeedbackSubmittedScreenProps> = ({ onClose }) => {

    // Auto-close after 3 seconds
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-500 font-sans">
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">

                <div className="w-24 h-24 bg-[#2D4A53]/10 dark:bg-teal-500/10 rounded-full flex items-center justify-center mb-6 animate-[bounce_1s_infinite]">
                    <ThumbsUp size={40} className="text-[#2D4A53] dark:text-teal-400 fill-current" />
                </div>

                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Thanks for your feedback!</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
                    We'll use it to improve your riding experience.
                </p>

                <div className="mt-8 w-12 h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#2D4A53] dark:bg-teal-500 animate-[translateX_3s_linear] w-full origin-left"></div>
                </div>
            </div>
        </div>
    );
};
