// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { BottomBar } from '@/components/layout/BottomBar';
import { LoginPopup } from '@/components/popups/LoginPopup';
import { CallButton } from '@/components/ui/CallButton';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Body Fitness Natural Aushadi | 100% Herbal Weight Loss — 18 Ayurvedic Herbs',
  description:
    'Body Fitness Natural Aushadi — Made with 18+ Ayurvedic herbs. Supports weight loss, appetite control, digestion, energy & immunity. 100% herbal, no added chemicals. Pan India delivery.',
  keywords:
    'herbal weight loss, ayurvedic aushadi, body fitness natural, weight loss powder india, 100% herbal supplement, pet kam karna, ayurvedic medicine weight loss',
  openGraph: {
    title: 'Body Fitness Natural | 18+ Ayurvedic Herbs | ₹1199',
    description:
      'Transform your body naturally. Made with 18+ Ayurvedic herbs. No chemicals. Pan India shipping.',
    images: ['/images/home.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Body Fitness Natural Aushadi',
    images: ['/images/home.jpg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Body Fitness Natural Aushadi',
  description:
    '100% Herbal weight loss supplement made with 18+ Ayurvedic herbs. Supports weight loss, digestion, appetite control, energy and immunity.',
  brand: { '@type': 'Brand', name: 'Body Fitness Natural' },
  offers: {
    '@type': 'Offer',
    priceCurrency: 'INR',
    price: '1199',
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'Organization', name: 'Body Fitness Natural' },
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '500',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a5c1a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="AT Herbal" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {/* Fixed background — always visible behind every page, never overlaps content */}
        <div className="global-bg-layer" aria-hidden="true" />

        {/* All page content sits above the background */}
        <div className="page-content">
          <Navbar />
          <main className="pt-[72px] pb-24">{children}</main>
          <BottomBar />
          <CallButton />
          <LoginPopup />
          <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
        </div>
      </body>
    </html>
  );
}