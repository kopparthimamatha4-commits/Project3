import '@/styles/globals.css';
<<<<<<< HEAD
import 'leaflet/dist/leaflet.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { AppShell } from '@/components/layout/AppShell';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { LocationProvider } from '@/context/LocationContext';
import { Inter } from 'next/font/google';
import type { NextPage } from 'next';
import type { ReactElement, ReactNode } from 'react';

const inter = Inter({ subsets: ['latin'] });

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
    getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
    Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
    const getLayout = Component.getLayout ?? ((page) => page);

    return (
        <AuthProvider>
            <ThemeProvider>
                <LocationProvider>
                    <Head>
                        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
                    </Head>
                    <style jsx global>{`
                        html {
                            font-family: ${inter.style.fontFamily};
                        }
                    `}</style>
                    <AppShell>
                        {getLayout(<Component {...pageProps} />)}
                    </AppShell>
                </LocationProvider>
            </ThemeProvider>
        </AuthProvider>
    );
}

=======
import type { AppProps } from 'next/app';
import AppShell from '@/components/layout/AppShell';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <AppShell>
            <Component {...pageProps} />
        </AppShell>
    );
}
>>>>>>> origin/feature/all-ui-updates
