import React from 'react';
import { Button } from '@/components/ui/Button';

interface DriverOnboardingStatusCardProps {
    currentStep: number;
    totalSteps?: number;
    isOnboardingCompleted: boolean;
    onAction: () => void;
}

export const DriverOnboardingStatusCard: React.FC<DriverOnboardingStatusCardProps> = ({
    currentStep,
    totalSteps = 5,
    isOnboardingCompleted,
    onAction
}) => {
    if (isOnboardingCompleted) return null;

    return (
        <div className="w-full border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 px-6 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50">
            {/* Left: Text */}
            <div className="flex flex-col text-center md:text-left">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    Complete your verification
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Verification required to receive ride requests
                </p>
            </div>

            {/* Center: Progress Steps */}
            <div className="flex items-center gap-1">
                {Array.from({ length: totalSteps }).map((_, index) => {
                    const stepNum = index + 1;
                    const isCompleted = stepNum < currentStep;
                    const isCurrent = stepNum === currentStep;

                    return (
                        <div key={index} className="flex items-center">
                            {/* Step Indicator */}
                            <div
                                className={`
                                    rounded-full transition-all duration-300
                                    ${isCompleted
                                        ? 'bg-emerald-900 w-2 h-2'
                                        : isCurrent
                                            ? 'bg-emerald-900 dark:bg-emerald-400 w-2.5 h-2.5 ring-2 ring-emerald-100 dark:ring-emerald-900/30'
                                            : 'bg-slate-200 dark:bg-slate-700 w-2 h-2'
                                    }
                                `}
                            />
                            {/* Connector Line */}
                            {index < totalSteps - 1 && (
                                <div
                                    className={`
                                        w-8 md:w-16 h-0.5 mx-1.5 transition-all duration-300 rounded-full
                                        ${isCompleted ? 'bg-emerald-900' : 'bg-slate-100 dark:bg-slate-800'}
                                    `}
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Right: CTA */}
            <div>
                <Button
                    size="sm"
                    onClick={onAction}
                    className="rounded-full px-6 py-1 h-8 text-xs font-medium bg-emerald-900 hover:bg-emerald-800 text-white shadow-sm transition-all hover:shadow-emerald-900/20"
                >
                    {currentStep <= 1 ? 'Get Started' : 'Continue'}
                </Button>
            </div>
        </div>
    );
};
