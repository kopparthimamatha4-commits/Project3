import React from 'react';
import { useRouter } from 'next/router';
import { IconlyHome, IconlyCompass, IconlyActivity, IconlyProfile } from '../../common/IconlyIcons';

export const BottomNav = () => {
    const router = useRouter();

    const links = [
        { href: '/rider/dashboard', icon: IconlyHome, label: 'Home' },
        { href: '/rider/services', icon: IconlyCompass, label: 'Services' },
        { href: '/rider/activity', icon: IconlyActivity, label: 'Activity' },
        { href: '/rider/account', icon: IconlyProfile, label: 'Account' },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe z-50">
            <div className="flex justify-around items-center h-16">
                {links.map((link) => {
                    const isActive = router.pathname === link.href;
                    return (
                        <button
                            key={link.href}
                            onClick={() => router.push(link.href)}
                            className={`flex flex-col items-center justify-center w-full h-full gap-1.5 ${isActive ? 'text-slate-900' : 'text-slate-400'
                                }`}
                        >
                            <link.icon
                                size={24}
                                color={isActive ? '#0f172a' : '#94a3b8'}
                            />
                            <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>{link.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
