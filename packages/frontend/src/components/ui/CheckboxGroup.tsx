import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxOption {
    value: string;
    label: string;
    description?: string;
}

interface CheckboxGroupProps {
    label?: string;
    options: CheckboxOption[];
    selectedValues: string[];
    onChange: (values: string[]) => void;
    className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ label, options, selectedValues, onChange, className = '' }) => {

    const toggleValue = (value: string) => {
        if (selectedValues.includes(value)) {
            onChange(selectedValues.filter(v => v !== value));
        } else {
            onChange([...selectedValues, value]);
        }
    };

    return (
        <div className={`space-y-3 ${className}`}>
            {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
            <div className="grid gap-3">
                {options.map((option) => {
                    const isSelected = selectedValues.includes(option.value);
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
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleValue(option.value)}
                                className="sr-only"
                            />
                            <div className={`
                                w-5 h-5 rounded-md border-2 flex items-center justify-center mt-0.5 mr-3 transition-colors
                                ${isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'}
                            `}>
                                {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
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
                        </label>
                    );
                })}
            </div>
        </div>
    );
};
