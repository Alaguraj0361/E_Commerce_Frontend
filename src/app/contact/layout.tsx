import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Best Boutique & Tailor in Thoothukudi (3rd Mile) | Map & WhatsApp',
  description:
    'Visit NALMARA FASHION at Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi 628008. View Google Map directions, boutique hours (Monday – Sunday, 9:30 AM – 10:00 PM), and reach us via WhatsApp +91 78712 07631 (Boutique & Orders) or +91 63831 63609 (Custom Stitching).',
  path: '/contact',
  keywords: [
    'nalmara fashion thoothukudi address',
    'best tailor near 3rd mile thoothukudi',
    'boutique contact number thoothukudi',
    'thoothukudi saree boutique location',
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
