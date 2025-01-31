import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script'; // Import the Script component

export const metadata: Metadata = {
  title: 'Overflow Creatives | Unlimited Graphic Design',
  description:
    'Design by real humans for humans, not AI. Unlimited graphic design for $999/month with dedicated project managers and 2-day lead time.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico?v=2" type="image/x-icon" />

        {/* Open Graph Meta Tags */}
        <meta property="og:image" content="/overflow-text-logo.svg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:title" content="Overflow Creatives | Unlimited Graphic Design" />
        <meta
          property="og:description"
          content="Design by real humans for humans, not AI. Unlimited graphic design for $999/month with dedicated project managers and 2-day lead time."
        />
        <meta property="og:url" content="https://www.overflowcreatives.com" />
        <meta property="og:type" content="website" />

        {/* Google Analytics Script */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-DS3EQ2ET2X`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DS3EQ2ET2X');
          `}
        </Script>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
