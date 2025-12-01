"use client";
import { useRouter } from 'next/router';
import Header from "./Header";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hideHeaderRoutes = ['/profile-setup', '/test-upload'];
  const shouldShowHeader = !hideHeaderRoutes.includes(router.pathname);

  return (
    <div className="app-wrapper">
      {shouldShowHeader && <Header />}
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
