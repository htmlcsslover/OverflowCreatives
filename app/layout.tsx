import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Overflow Creatives | Unlimited Graphic Design',
  description: 'Design by real humans for humans, not AI. Unlimited graphic design for $999/month with dedicated project managers and 2-day lead time.',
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
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
