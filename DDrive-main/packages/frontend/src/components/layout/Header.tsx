import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import DDriveLogo from '@/utils/ddrive-logo.svg';

export const Header: React.FC = () => {
    return (
        <header
            className="sticky top-0 z-50 h-16 flex items-center px-6 justify-between shadow-sm"
            style={{
                backgroundColor: '#FFFFFF',
                borderBottom: '1px solid #E5E5E5'
            }}
        >
            {/* Logo on Left */}
            <Link href="/" className="flex items-center gap-2 ml-4">
                <img
                    src={DDriveLogo.src || DDriveLogo}
                    alt="D-Drive Logo"
                    className="w-[9.5rem] h-[9.5rem] object-contain"
                />
            </Link>

            {/* Sign Up and Login buttons on Right */}
            <nav className="flex items-center gap-3">
                <Link href="/choose-role">
                    <Button variant="outline" className="px-6">
                        Sign Up
                    </Button>
                </Link>
                <Link href="/choose-role">
                    <Button variant="primary" className="px-6">
                        Login
                    </Button>
                </Link>
            </nav>
        </header>
    );
};
