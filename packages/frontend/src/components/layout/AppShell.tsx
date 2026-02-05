<<<<<<< HEAD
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
=======
"use client";
import { useRouter } from 'next/router';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <div className="app-wrapper">
      <main className="main-content">
        {children}
      </main>


      <style jsx>{`
        .app-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #F4F4F4;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        }

        :global(body) {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        :global(*) {
          box-sizing: border-box;
        }

        .main-content {
          flex: 1;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .main-content {
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
}
>>>>>>> origin/feature/all-ui-updates
