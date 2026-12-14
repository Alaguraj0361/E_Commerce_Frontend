import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Best Boutique in Thoothukudi | About NALMARA FASHION Heritage & Atelier',
  description:
    'Learn about NALMARA FASHION in Thoothukudi — pairing direct-weaver saree collections with in-house bridal Aari embroidery, ladies tailoring & saree pre-pleating.',
  path: '/about',
  keywords: [
    'best boutique in thoothukudi',
    'thoothukudi best boutique',
    'about nalmara fashion thoothukudi',
    'thoothukudi best tailoring shop',
  ],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
