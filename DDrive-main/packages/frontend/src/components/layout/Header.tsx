import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { DropdownButton } from '@/components/ui/DropdownButton';
import DDriveLogo from '@/utils/ddrive-logo.svg';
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
            <Link href="/" className="flex items-center gap-2 ml-4">
                <img
                    src={DDriveLogo.src || DDriveLogo}
                    alt="D-Drive Home"
                    className="w-[9.5rem] h-[9.5rem] object-contain"
                />
            </Link>

            {/* Sign Up and Login buttons on Right */}
            <nav className="flex items-center gap-6">
                <DropdownButton
                    label={
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-medium text-black">Sign <span className="text-black">Up</span></span>
                            <AuthDoorIcon />
                        </div>
                    }
                    variant="outline"
                    mode="signup"
                    hideChevron
                    className="border-slate-300 hover:border-blue-400 hover:bg-white shadow-sm hover:shadow-md px-1"
                />
                <DropdownButton
                    label={
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-medium text-green-700">Log In</span>
                            <AuthDoorIcon />
                        </div>
                    }
                    variant="outline"
                    mode="login"
                    hideChevron
                    className="border-slate-300 hover:border-green-400 hover:bg-white shadow-sm hover:shadow-md px-1"
                />
            </nav>
        </header>
    );
};
