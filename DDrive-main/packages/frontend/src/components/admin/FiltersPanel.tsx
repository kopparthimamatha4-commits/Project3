import React from 'react';

export const FiltersPanel: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded shadow mb-4 flex gap-4">
            <input type="text" placeholder="Search..." className="border p-2 rounded" />
            <select className="border p-2 rounded">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Inactive</option>
            </select>
        </div>
    );
};
