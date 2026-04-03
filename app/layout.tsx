import type { Metadata } from 'next';
import { Playfair_Display, Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import CursorGlow from '@/components/ui/CursorGlow';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://foodbrew.com'),
  title: {
    default: 'FOOD BREW — Where Gourmet Food Meets Signature Brew',
    template: '%s | FOOD BREW',
  },
  description:
    'A premium fusion dining experience where chef-crafted gourmet dishes meet artisan specialty coffee. Reserve your table or order online at FOOD BREW.',
  keywords: [
    'premium restaurant',
    'artisan coffee',
    'fusion dining',
    'specialty coffee',
    'gourmet food',
    'fine dining',
    'food brew',
    'signature brews',
    'chef-crafted dishes',
  ],
  authors: [{ name: 'FOOD BREW' }],
  creator: 'FOOD BREW',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://foodbrew.com',
    siteName: 'FOOD BREW',
    title: 'FOOD BREW — Where Gourmet Food Meets Signature Brew',
    description:
      'A premium fusion dining experience where chef-crafted gourmet dishes meet artisan specialty coffee.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FOOD BREW — Premium Fusion Dining',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FOOD BREW — Where Gourmet Food Meets Signature Brew',
    description:
      'A premium fusion dining experience where chef-crafted gourmet dishes meet artisan specialty coffee.',
    images: ['/images/og-image.jpg'],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1F120B" />
      </head>
      <body className="grain-texture">
        <SmoothScrollProvider>
          <CursorGlow />
          <Navbar />
          <main>{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
