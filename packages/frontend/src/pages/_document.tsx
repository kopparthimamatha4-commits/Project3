import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                {/* PWA Manifest */}
                <link rel="manifest" href="/manifest.json" />
                <link rel="apple-touch-icon" href="/ddrive-logo.png" />

                {/* Favicon */}
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <link rel="icon" type="image/png" href="/ddrive-logo-H.png" />

                {/* Meta tags */}
                <meta name="description" content="D-Drive - Smart Drivers. Smooth Journeys." />
                <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
                <meta name="theme-color" content="#0f172a" media="(prefers-color-scheme: dark)" />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
