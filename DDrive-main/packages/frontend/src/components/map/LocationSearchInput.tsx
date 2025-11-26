import React from 'react';

export const LocationSearchInput: React.FC = () => {
    return (
        <input
            type="text"
            placeholder="Search location..."
            className="w-full px-4 py-2 border border-gray-300 rounded shadow-sm"
        />
    );
};
