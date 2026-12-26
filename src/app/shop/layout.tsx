import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Sarees, Girls Party Wear Gowns & Kids Dresses in Thoothukudi | Best Boutique Collections',
  description:
    'Shop trending silk, Banarasi, tissue & cotton saree collections, girls party wear gowns, birthday frocks, butterfly gowns & kids ethnic wear in Thoothukudi at NALMARA FASHION. COD & fast Tamil Nadu delivery.',
  path: '/shop',
  keywords: [
    'trending sarees collections in thoothukudi',
    'new model saree collections',
    'latest saree collections in thoothukudi',
    'best saree shop in thoothukudi',
    'girls party wear gowns in thoothukudi',
    'best girls dress shop in thoothukudi',
    'birthday frocks for girls thoothukudi',
    'kids wear shop in thoothukudi',
    'best boutique in thoothukudi',
  ],
  image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
