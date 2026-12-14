import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Saree, Bridal Blouse & Pre-Pleating Style Guides | Thoothukudi Journal',
  description:
    'Expert fashion guides from NALMARA FASHION Thoothukudi on choosing signature saree collections, custom bridal Aari blouses, silk care, and saree pre-pleating.',
  path: '/blog',
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
