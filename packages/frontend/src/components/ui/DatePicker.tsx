import React, { useRef } from 'react';
import { Calendar } from 'lucide-react';

interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({ label, error, className = '', ...props }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleIconClick = () => {
        if (inputRef.current) {
            inputRef.current.showPicker();
        }
    };

    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
            <div className="relative group">
                <input
                    ref={inputRef}
                    type="date"
                    className={`
                        w-full px-4 py-3 pl-12 rounded-xl border-2 bg-white text-slate-900 font-medium placeholder-slate-400
                        focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all
                        ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200 hover:border-slate-300'}
                        ${className}
                    `}
                    {...props}
                />
                <Calendar
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors cursor-pointer"
                    size={20}
                    onClick={handleIconClick}
                />
            </div>
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
        </div>
    );
};
