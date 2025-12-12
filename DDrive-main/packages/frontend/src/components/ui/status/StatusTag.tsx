import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

export type StatusVariant = "success" | "warning" | "error" | "info";

export interface StatusTagProps {
    variant: StatusVariant;
    label: string;
    className?: string;
}

const variantStyles: Record<StatusVariant, string> = {
    // WCAG AA compliant colors (text-800 usually needed for contrast on bg-100)
    success: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    warning: "bg-yellow-100 text-yellow-800 border border-yellow-200",
    error: "bg-red-100 text-red-800 border border-red-200",
    info: "bg-blue-100 text-blue-800 border border-blue-200",
};

const variantIcons: Record<StatusVariant, React.ReactNode> = {
    success: <CheckCircle className="w-3 h-3" />,
    warning: <AlertTriangle className="w-3 h-3" />,
    error: <XCircle className="w-3 h-3" />,
    info: <Info className="w-3 h-3" />,
};

export const StatusTag: React.FC<StatusTagProps> = ({ variant, label, className = '' }) => {
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors ${variantStyles[variant]} ${className}`}
        >
            {variantIcons[variant]}
            <span className="capitalize">{label}</span>
        </span>
    );
};

export default StatusTag;

// Usage Examples:
// <StatusTag variant="success" label="Completed" />
// <StatusTag variant="warning" label="Pending" />
// <StatusTag variant="error" label="Cancelled" />
// <StatusTag variant="info" label="In Progress" />

// In table cell:
// <td><StatusTag variant="success" label="Active" /></td>
