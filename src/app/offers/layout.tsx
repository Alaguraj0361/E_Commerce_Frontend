import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Festive Offers & Saree Discounts | NALMARA FASHION Thoothukudi',
  description:
    'Special bridal and festive discounts on saree collections, designer dresses, and boutique ensembles at NALMARA FASHION, Thoothukudi.',
  path: '/offers',
});

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
