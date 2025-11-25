import React from 'react';
import Link from 'next/link';

export const Header: React.FC = () => {
    return (
        <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 justify-between">
            <Link href="/" className="text-xl font-bold text-blue-600">D-Drive</Link>
            <nav className="space-x-4">
                <Link href="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
            </nav>
        </header>
    );
};
