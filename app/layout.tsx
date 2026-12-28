import React from "react";
import type { Metadata } from 'next';
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://8keverest.com'),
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
  authors: [{ name: '8K Everest Motion Pictures (P) Ltd.', url: 'https://8keverest.com' }],
  creator: '8K Everest',
  publisher: '8K Everest Motion Pictures (P) Ltd.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/8k-everest-logo.jpeg',
    shortcut: '/8k-everest-logo.jpeg',
    apple: '/8k-everest-logo.jpeg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://8keverest.com',
    siteName: '8K Everest',
    title: '8K Everest - Global Music Distribution & Artist Services',
    description:
      'Distribute your music to 150+ digital streaming platforms worldwide. Keep 100% of your earnings with transparent monthly payouts.',
    images: [
      {
        url: '/8k-everest-logo.jpeg',
        width: 1200,
        height: 1200,
        alt: '8K Everest - Global Music Distribution',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '8K Everest - Global Music Distribution & Artist Services',
    description:
      'Distribute your music to 150+ platforms worldwide. Keep 100% of your royalties with 8K Everest.',
    images: ['/8k-everest-logo.jpeg'],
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
    canonical: 'https://8keverest.com',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '8K Everest',
  url: 'https://8keverest.com',
  logo: 'https://8keverest.com/8k-everest-logo.jpeg',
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
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
