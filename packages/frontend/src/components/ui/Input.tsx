<<<<<<< HEAD
import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { CustomClosedEyeIcon } from './CustomIcons';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    suffixAction?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, id, className = '', type, suffixAction, ...props }, ref) => {
        const autoId = React.useId();
        const inputId = id ?? props.name ?? autoId;
        const errorId = error ? `${inputId}-error` : undefined;

        const [showPassword, setShowPassword] = useState(false);
        const isPassword = type === 'password';
        const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

        const togglePasswordVisibility = () => {
            setShowPassword(!showPassword);
        };

        // WCAG-compliant contrast updated
        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="text-sm font-medium text-slate-700"
                    >
                        {label} {props.required && <span className="text-red-500">*</span>}
                    </label>
                )}
                <div className="relative">
                    <input
                        id={inputId}
                        type={inputType}
                        ref={ref}
                        aria-invalid={Boolean(error)}
                        aria-describedby={errorId}
                        className={`
                            w-full px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none caret-slate-900 text-slate-900
                            ${error
                                ? 'border-red-600 bg-red-50 text-red-900 placeholder-red-900/50 focus:ring-2 focus:ring-red-600 focus:border-transparent'
                                : 'border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-800 focus:border-transparent hover:border-slate-400'
                            }
                            ${isPassword ? 'pr-12' : ''}
                            ${className}
                        `}
                        {...props}
                    />
                    {isPassword && (
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors p-1"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? (
                                <Eye size={20} />
                            ) : (
                                <CustomClosedEyeIcon size={20} />
                            )}
                        </button>
                    )}
                    {suffixAction && (
                        <div className="absolute right-2 top-1/2 -translate-y-1/2">
                            {suffixAction}
                        </div>
                    )}
                </div>
                {error && (
                    <p id={errorId} className="text-xs font-medium text-red-600">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
=======
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1">
            {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
            <input
                className={`px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
                {...props}
            />
        </div>
    );
};
>>>>>>> origin/feature/all-ui-updates
