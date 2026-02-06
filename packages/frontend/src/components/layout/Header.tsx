import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { DropdownButton } from '@/components/ui/DropdownButton';

import { AuthDoorIcon } from '@/components/ui/AuthDoorIcon';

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
            {/* Logo on Left */}
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity" aria-label="D-Drive Home">
                <img
                    src="/logo.png"
                    alt="D-Drive Home"
                    className="h-14 w-auto object-contain"
                />
            </Link>

            {/* Sign Up and Login buttons on Right */}
            <nav className="flex items-center gap-6">
                <DropdownButton
                    label={
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-medium text-slate-900 group-hover:text-blue-900 transition-colors">Sign Up</span>
                            <AuthDoorIcon className="text-slate-900 group-hover:text-blue-900 transition-colors" />
                        </div>
                    }
                    variant="outline"
                    mode="signup"
                    size="sm"
                    hideChevron
                    className="h-12 border-slate-300 hover:border-blue-600 hover:bg-white transition-all duration-300 px-5"
                />
                <DropdownButton
                    label={
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-medium text-slate-900 group-hover:text-green-900 transition-colors">Log In</span>
                            <AuthDoorIcon className="text-slate-900 group-hover:text-green-900 transition-colors" />
                        </div>
                    }
                    variant="outline"
                    mode="login"
                    size="sm"
                    hideChevron
                    className="h-12 border-slate-300 hover:border-green-600 hover:bg-white transition-all duration-300 px-5"
                />
            </nav>
        </header>
    );
};
