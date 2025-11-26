import React from 'react';
import { Input } from './Input';

interface FormFieldProps extends React.ComponentProps<typeof Input> {
    helperText?: string;
}

export const FormField: React.FC<FormFieldProps> = ({ helperText, error, ...inputProps }) => (
    <div className="flex flex-col gap-1.5">
        <Input error={error} {...inputProps} />
        {!error && helperText && (
            <p className="text-xs" style={{ color: '#333333' }}>
                {helperText}
            </p>
        )}
    </div>
);