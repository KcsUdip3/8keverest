import React from "react";
import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { site } from '@/lib/site';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-instrument',
});

export const viewport: Viewport = {
  themeColor: '#0b0908',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.8keverest.com'),
  title: {
    default: '8K Everest - Global Music Distribution & Artist Services',
    template: '%s | 8K Everest',
  },
  description:
    'Distribute your music to 150+ streaming platforms worldwide including Spotify, Apple Music, TikTok, and YouTube. Keep 100% of your royalties with 8K Everest.',
  keywords: [
    'music distribution',
    'global music distribution',
    'independent artist',
    'Spotify distribution',
    'Apple Music release',
    'TikTok sound monetization',
    'YouTube Content ID',
    'keep 100% royalties',
    'Nepal music distribution',
    'South Asian artists',
    '8K Everest',
    'Label Services',
    'music publishing',
    'sync licensing',
  ],
  authors: [{ name: '8K Everest Motion Pictures (P) Ltd.', url: 'https://www.8keverest.com' }],
  creator: '8K Everest',
  publisher: '8K Everest Motion Pictures (P) Ltd.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.8keverest.com',
    siteName: '8K Everest',
    title: '8K Everest - Global Music Distribution & Artist Services',
    description:
      'Distribute your music to 150+ digital streaming platforms worldwide. Keep 100% of your earnings with transparent monthly payouts.',
  },
  twitter: {
    card: 'summary_large_image',
    title: '8K Everest - Global Music Distribution & Artist Services',
    description:
      'Distribute your music to 150+ platforms worldwide. Keep 100% of your royalties with 8K Everest.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.8keverest.com',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  legalName: site.legalName,
  email: site.email,
  url: 'https://www.8keverest.com',
  logo: 'https://www.8keverest.com/8k-everest-logo.jpeg',
  description:
    'Global music distribution and artist services for independent artists, record labels, and producers worldwide.',
  sameAs: [
    'https://www.instagram.com/8keverest',
    'https://www.youtube.com/@8keverest',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+977-9851061954',
    contactType: 'customer support',
    areaServed: 'Worldwide',
    availableLanguage: ['English', 'Nepali', 'Hindi'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-ember px-5 py-3 font-medium text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
