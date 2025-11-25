import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
            <h1 className="text-4xl font-bold mb-8">Welcome to D-Drive</h1>
            <div className="space-x-4">
                <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Login
                </Link>
                <Link href="/signup" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                    Sign Up
                </Link>
            </div>
        </div>
    );
}
