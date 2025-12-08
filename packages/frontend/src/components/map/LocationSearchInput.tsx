import React from 'react';

interface LocationSearchInputProps {
    placeholder?: string;
    onSelect?: (location: any) => void;
}

export const LocationSearchInput: React.FC<LocationSearchInputProps> = ({ placeholder, onSelect }) => {
    return (
        <input
            type="text"
            placeholder={placeholder || "Search location..."}
            className="w-full px-4 py-2 border border-gray-300 rounded shadow-sm"
            onChange={(e) => onSelect && onSelect(e.target.value)}
        />
    );
};
