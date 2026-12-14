import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Best Sellers — Trending Sarees Collections in Thoothukudi | NALMARA FASHION',
  description:
    'Shop trending sarees collections in Thoothukudi, new model saree collections, and latest saree collections in Thoothukudi alongside designer kurtis and kids pattu frocks at NALMARA FASHION.',
  path: '/best-sellers',
  keywords: [
    'trending sarees collections in thoothukudi',
    'latest saree collections in thoothukudi',
    'new model saree collections',
    'best saree collection in thoothukudi',
    'best saree collections',
  ],
});

export default function BestSellersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
