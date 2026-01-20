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
                    src="/ddrive-logo-H.png"
                    alt="D-Drive"
                    className="h-10 w-auto object-contain"
                />
            </Link>

            {/* Sign Up and Login buttons on Right */}
            <nav className="flex items-center gap-6">
                <DropdownButton
                    label={
                        <div className="flex items-center justify-center gap-1.5 w-full">
                            <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900 transition-colors">Sign Up</span>
                            <AuthDoorIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                        </div>
                    }
                    variant="outline"
                    mode="signup"
                    size="sm"
                    hideChevron
                    className="!w-[100px] !justify-center !border-slate-200 hover:!border-slate-800 hover:!bg-transparent !shadow-none !px-0 transition-all duration-300"
                />
                <DropdownButton
                    label={
                        <div className="flex items-center justify-center gap-1.5 w-full">
                            <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900 transition-colors">Log In</span>
                            <AuthDoorIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                        </div>
                    }
                    variant="outline"
                    mode="login"
                    size="sm"
                    hideChevron
                    className="!w-[100px] !justify-center !border-slate-200 hover:!border-slate-800 hover:!bg-transparent !shadow-none !px-0 transition-all duration-300"
                />
            </nav>
        </header>
    );
};
