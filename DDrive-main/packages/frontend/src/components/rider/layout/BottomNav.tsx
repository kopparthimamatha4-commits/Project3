import React from 'react';
import { Home, Calendar, Clock, Headphones, Settings, LayoutGrid } from 'lucide-react';
import { useRouter } from 'next/router';

export const BottomNav: React.FC = () => {
    const router = useRouter();
    const currentPath = router.pathname;

    const navItems = [
        { icon: Home, label: 'Home', path: '/rider/dashboard' },
        { icon: Calendar, label: 'Bookings', path: '/rider/history' },
        // { icon: LayoutGrid, label: 'Services', path: '/rider/services', highlight: true }, // Removed Services button
        { icon: Headphones, label: 'Support', path: '/rider/support' },
        { icon: Settings, label: 'Settings', path: '/rider/settings' },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 z-50 sm:hidden transition-colors duration-300">
            <div className="flex items-stretch h-16">
                {navItems.map((item) => {
                    const isActive = currentPath === item.path;

                    return (
                        <button
                            key={item.label}
                            onClick={() => router.push(item.path)}
                            className={`
                                flex-1 flex flex-col items-center justify-center gap-1
                                transition-all duration-200 relative group
                                ${isActive ? 'bg-slate-50 dark:bg-slate-800' : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800'}
                            `}
                        >
                            {/* Top Indicator Line */}
                            {isActive && (
                                <div className="absolute top-0 left-0 right-0 h-0.5 bg-slate-900 dark:bg-white mx-4"></div>
                            )}

                            <item.icon
                                size={item.highlight ? 24 : 24}
                                strokeWidth={isActive ? 2.5 : 2}
                                className={`
                                    ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'}
                                    transition-colors
                                `}
                            />
                            {/* Label Hidden as per request for minimal icon-only nav */}
                            <span className="sr-only">{item.label}</span>
                        </button>
                    );
                })}
            </div>
            {/* Safe Area for iPhone Home Indicator */}
            <div className="h-safe-bottom bg-white dark:bg-slate-900"></div>
        </div>
    );
};
