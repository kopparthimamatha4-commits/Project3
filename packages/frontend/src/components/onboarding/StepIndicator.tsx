import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
    currentStep: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
    const steps = [
        { id: 1, label: 'Role' },
        { id: 2, label: 'Setup' },
        { id: 3, label: 'Ready' },
    ];

    return (
        <div className="w-full max-w-md mx-auto mb-12">
            <div className="relative flex items-center justify-between">
                {/* Connecting Line */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 rounded-full -z-10"></div>
                <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 rounded-full -z-10 transition-all duration-500 ease-in-out"
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step) => {
                    const isCompleted = currentStep > step.id;
                    const isActive = currentStep === step.id;

                    return (
                        <div key={step.id} className="flex flex-col items-center gap-2 bg-slate-50 px-2">
                            <div
                                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                  ${isActive ? 'border-blue-600 bg-white text-blue-600 scale-110 shadow-md shadow-blue-200' : ''}
                  ${isCompleted ? 'border-emerald-500 bg-emerald-500 text-white' : ''}
                  ${!isActive && !isCompleted ? 'border-slate-200 bg-slate-50 text-slate-400' : ''}
                `}
                            >
                                {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                            </div>
                            <span
                                className={`
                  text-xs font-medium transition-colors duration-300
                  ${isActive ? 'text-blue-700' : ''}
                  ${isCompleted ? 'text-emerald-600' : ''}
                  ${!isActive && !isCompleted ? 'text-slate-400' : ''}
                `}
                            >
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
