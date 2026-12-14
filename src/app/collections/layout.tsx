import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Curated, Latest & New Model Saree Collections in Thoothukudi',
  description:
    'Browse trending sarees collections in Thoothukudi, new model saree collections, and latest saree collections in Thoothukudi alongside festive lehengas, party gowns, and kids pattu pavadai at NALMARA FASHION.',
  path: '/collections',
  keywords: [
    'trending sarees collections in thoothukudi',
    'new model saree collections',
    'latest saree collections in thoothukudi',
    'best saree collection spot in thoothukudi',
    'best saree collections',
  ],
});

export default function CollectionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
