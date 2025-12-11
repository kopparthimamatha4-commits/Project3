import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { AppShell } from '@/components/layout/AppShell';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <AuthProvider>
            <ThemeProvider>
                <AppShell>
                    <Component {...pageProps} />
                </AppShell>
            </ThemeProvider>
        </AuthProvider>
    );
}
