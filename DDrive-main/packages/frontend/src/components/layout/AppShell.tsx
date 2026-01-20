import React from 'react';
import { useRouter } from 'next/router';
import { Header } from './Header';

interface AppShellProps {
    children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
    const router = useRouter();
    // Navbar should only be present on the landing page
    const showHeader = router.pathname === '/';

    return (
        <div className="min-h-screen flex flex-col">
            {showHeader && <Header />}
            <main className="flex-1 flex flex-col">
                {children}
            </main>
        </div>
    );
};
