import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'New Arrivals — Latest & New Model Saree Collections in Thoothukudi',
  description:
    'Discover trending sarees collections in Thoothukudi, new model saree collections, latest saree collections in Thoothukudi, bridal lehengas, party gowns, and kids ethnic wear just arrived at NALMARA FASHION.',
  path: '/new-arrivals',
  keywords: [
    'new model saree collections',
    'latest saree collections in thoothukudi',
    'trending sarees collections in thoothukudi',
    'new arrival sarees thoothukudi',
    'best saree collections',
  ],
});

export default function NewArrivalsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
