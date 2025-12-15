import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, id, className = '', ...props }, ref) => {
        const autoId = React.useId();
        const inputId = id ?? props.name ?? autoId;
        const errorId = error ? `${inputId}-error` : undefined;

        // WCAG-compliant contrast updated
        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="text-sm font-medium text-slate-700"
                    >
                        {label}
                    </label>
                )}
                <input
                    id={inputId}
                    ref={ref}
                    aria-invalid={Boolean(error)}
                    aria-describedby={errorId}
                    className={`
                        px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none
                        ${error
                            ? 'border-red-600 bg-red-50 text-red-900 placeholder-red-900/50 focus:ring-2 focus:ring-red-600 focus:border-transparent'
                            : 'border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-800 focus:border-transparent hover:border-slate-400'
                        }
                        ${className}
                    `}
                    {...props}
                />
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
