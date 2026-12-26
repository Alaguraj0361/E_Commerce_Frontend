import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Alex_Brush } from 'next/font/google';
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

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const alexBrush = Alex_Brush({
  subsets: ['latin'],
  variable: '--font-signature',
  display: 'swap',
  weight: '400',
});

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
    <html lang="en-IN" className={`${playfair.variable} ${plusJakarta.variable} ${alexBrush.variable}`}>
      <head>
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
