import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Trending, Latest & New Model Saree Collections in Thoothukudi | Silk, Festive & Cotton Sarees',
  description:
    'Shop trending sarees collections in Thoothukudi, new model saree collections, and latest saree collections in Thoothukudi at NALMARA FASHION — bridal & soft silk sarees, designer sarees, cotton sarees, festive sudidars, long tops & kids ethnic wear.',
  path: '/shop',
  keywords: [
    'trending sarees collections in thoothukudi',
    'new model saree collections',
    'latest saree collections in thoothukudi',
    'best saree collection in thoothukudi',
    'best saree collection spot in thoothukudi',
    'best saree collections',
    'best saree shop thoothukudi',
    'silk saree collections thoothukudi',
    'party wear sarees thoothukudi',
  ],
  image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
