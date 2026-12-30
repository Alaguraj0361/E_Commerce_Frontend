import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { ToastProvider } from '../components/ui/ToastProvider';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import { BottomNav } from '../components/layout/BottomNav';
import { SmoothScrollProvider } from '../components/layout/SmoothScrollProvider';
import { BoutiqueCursor } from '../components/layout/BoutiqueCursor';
import {
  BUSINESS_INFO,
  CORE_SEO_KEYWORDS,
  SITE_URL,
  buildGlobalJsonLd,
} from '../lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS_INFO.name} | Best Boutique, Sarees, Girls Gowns & Ladies Tailor in Thoothukudi`,
    template: `%s | ${BUSINESS_INFO.name} Thoothukudi`,
  },
  description:
    'Visit NALMARA FASHION — Thoothukudi’s #1 boutique, ladies tailoring shop & saree showroom at 3rd Mile. Shop trending silk & designer sarees, girls party wear gowns, birthday frocks, kids pattu pavadai & dresses, plus bridal Aari blouse stitching, custom chudithar, gown tailoring & saree pre-pleating.',
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: BUSINESS_INFO.name, url: SITE_URL }],
  creator: BUSINESS_INFO.name,
  publisher: BUSINESS_INFO.name,
  category: 'fashion',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/nalmara-logo.jpg',
    apple: '/images/nalmara-logo.jpg',
  },
  openGraph: {
    title: `${BUSINESS_INFO.name} | Best Boutique, Tailoring Shop & Saree Collection in Thoothukudi`,
    description:
      'Thoothukudi’s premier boutique & bespoke ladies tailoring studio — trending sarees collections in Thoothukudi, new model & latest saree collections, bridal Aari blouses, chudithar, kids pattu pavadai, and saree pre-pleating.',
    url: SITE_URL,
    siteName: BUSINESS_INFO.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/nalmara/hero_slide_1_purple_gown.jpg',
        width: 1024,
        height: 576,
        alt: 'NALMARA FASHION — Best Boutique & Saree Collection in Thoothukudi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS_INFO.name} | Best Boutique & Tailoring Shop in Thoothukudi`,
    description:
      'Best saree collections, bridal Aari work blouses, custom ladies tailoring & saree pre-pleating in Thoothukudi.',
    images: ['/images/nalmara/hero_slide_1_purple_gown.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Thoothukudi, Tamil Nadu',
    'geo.position': `${BUSINESS_INFO.latitude};${BUSINESS_INFO.longitude}`,
    ICBM: `${BUSINESS_INFO.latitude}, ${BUSINESS_INFO.longitude}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const globalSchema = buildGlobalJsonLd();

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@400..700&display=swap"
        />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://api.nalmarafashion.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.nalmarafashion.com" />
        <link
          rel="preload"
          as="image"
          href="/images/nalmara/hero_slide_1_purple_gown.jpg"
          fetchPriority="high"
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-[#FCFBFD] text-[#1E1326] selection:bg-[#720156] selection:text-[#F7EED7] w-full max-w-full overflow-x-clip relative antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
        <SmoothScrollProvider />
        <BoutiqueCursor />
        <ToastProvider />
        <Navbar />
        <CartDrawer />
        <main className="flex-1 w-full max-w-full overflow-x-clip pb-16 lg:pb-0">{children}</main>
        <WhatsAppButton />
        <BottomNav />
        <Footer />
      </body>
    </html>
  );
}
