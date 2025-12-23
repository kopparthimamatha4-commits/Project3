import React from 'react';
import { useRouter } from 'next/router';
import { Header } from './Header';

interface AppShellProps {
    children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
    const router = useRouter();
    const isRiderPage = router.pathname.startsWith('/rider');
    const isDriverPage = router.pathname.startsWith('/driver');

    const isAdminPage = router.pathname.startsWith('/admin');

    return (
        <div className="min-h-screen flex flex-col">
            {!isRiderPage && !isDriverPage && !isAdminPage && <Header />}
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
};
