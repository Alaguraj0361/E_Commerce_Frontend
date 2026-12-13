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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://nalmarafashion.vercel.app'
  ),
  title: 'NALMARA FASHION • Tradition Woven in Elegance | Luxury Sarees & Ethnic Couture',
  description:
    'Discover beautiful sarees and timeless ethnic styles for every special moment. Curated collections of Kanchivaram silks, cotton sarees, festive wear, and bespoke party ensembles.',
  keywords: [
    'nalmara fashion',
    'sarees',
    'kanchivaram silk saree',
    'semi kanchivaram',
    'cotton sarees',
    'festive collection',
    'party wear saree',
    'kidswear ethnic',
  ],
  icons: {
    icon: '/images/nalmara-logo.jpg',
    apple: '/images/nalmara-logo.jpg',
  },
  openGraph: {
    title: 'NALMARA FASHION • Tradition Woven in Elegance',
    description: 'Discover beautiful sarees and timeless ethnic styles for every special moment.',
    type: 'website',
    images: ['/images/nalmara-logo.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable} ${alexBrush.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-[#FCFBFD] text-[#1E1326] selection:bg-[#720156] selection:text-[#F7EED7] w-full max-w-full overflow-x-clip relative antialiased">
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
