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

        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label 
                        htmlFor={inputId} 
                        className="text-sm font-medium"
                        style={{ color: '#333333' }}
                    >
                        {label}
                    </label>
                )}
                <input
                    id={inputId}
                    ref={ref}
                    aria-invalid={Boolean(error)}
                    aria-describedby={errorId}
                    className={`px-4 py-3 border rounded-lg focus:outline-none transition-all text-sm ${className}`}
                    style={{
                        borderColor: error ? '#DC2626' : '#E5E5E5',
                        backgroundColor: '#FFFFFF',
                        color: '#333333',
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = error ? '#DC2626' : '#1A3A86';
                        e.currentTarget.style.boxShadow = `0 0 0 3px ${error ? 'rgba(220, 38, 38, 0.1)' : 'rgba(26, 58, 134, 0.1)'}`;
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = error ? '#DC2626' : '#E5E5E5';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                    {...props}
                />
                {error && (
                    <p id={errorId} className="text-xs font-medium" style={{ color: '#DC2626' }}>
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
