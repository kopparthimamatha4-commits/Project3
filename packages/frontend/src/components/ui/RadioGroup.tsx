import React from 'react';
import { Check } from 'lucide-react';

interface RadioOption {
    value: string;
    label: string;
    description?: string;
}

interface RadioGroupProps {
    label?: string;
    options: RadioOption[];
    value: string;
    onChange: (value: string) => void;
    name?: string;
    className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ label, options, value, onChange, name, className = '' }) => {
    return (
        <div className={`space-y-3 ${className}`}>
            {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
            <div className="grid gap-3">
                {options.map((option) => {
                    const isSelected = value === option.value;
                    return (
                        <label
                            key={option.value}
                            className={`
                                relative flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                                ${isSelected 
                                    ? 'border-blue-600 bg-blue-50/50 shadow-sm' 
                                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                                }
                            `}
                        >
                            <input
                                type="radio"
                                name={name}
                                value={option.value}
                                checked={isSelected}
                                onChange={() => onChange(option.value)}
                                className="sr-only"
                            />
                            <div className={`
                                w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 mr-3 transition-colors
                                ${isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'}
                            `}>
                                {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                            </div>
                            <div className="flex-1">
                                <div className={`font-semibold ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                                    {option.label}
                                </div>
                                {option.description && (
                                    <p className={`text-sm mt-0.5 ${isSelected ? 'text-blue-700' : 'text-slate-500'}`}>
                                        {option.description}
                                    </p>
                                )}
                            </div>
                            {isSelected && (
                                <Check className="absolute top-4 right-4 w-5 h-5 text-blue-600" />
                            )}
                        </label>
                    );
                })}
            </div>
        </div>
    );
};
