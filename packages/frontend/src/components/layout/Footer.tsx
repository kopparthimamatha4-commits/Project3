import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200 py-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} D-Drive. All rights reserved.</p>
        </footer>
    );
};
