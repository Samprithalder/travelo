import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/layout';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://travel-app-sand-psi.vercel.app'),
  title: 'Travelo — Fast Currency Converter & Travel Companion',
  description: 'Instant, precise currency conversion with live rates. Works offline. Built for travelers.',
  keywords: ['currency converter', 'exchange rates', 'travel', 'finance', 'forex'],
  authors: [{ name: 'Travelo' }],
  creator: 'Travelo',
  publisher: 'Travelo',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://travel-app-sand-psi.vercel.app',
    siteName: 'Travelo',
    title: 'Travelo — Fast Currency Converter & Travel Companion',
    description: 'Instant, precise currency conversion with live rates. Works offline. Built for travelers.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Travelo Currency Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travelo — Fast Currency Converter',
    description: 'Instant, precise currency conversion with live rates. Works offline.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#FAFAFA',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontClass = `${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`;

  return (
    <html lang="en" className={fontClass}>
      <head>
        <link rel="preconnect" href="https://api.frankfurter.dev" />
        <link rel="dns-prefetch" href="https://api.frankfurter.dev" />
      </head>
      <body className="bg-bg text-ink antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}