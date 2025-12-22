import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                {/* Favicon */}
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <link rel="icon" type="image/png" href="/ddrive-logo-H.png" />
                
                {/* Meta tags */}
                <meta name="description" content="D-Drive - Smart Drivers. Smooth Journeys." />
                <meta name="theme-color" content="#10b981" />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
