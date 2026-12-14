import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Best Tailoring Shop & Ladies Tailor in Thoothukudi | Bridal Blouses & Saree Pre-Pleating',
  description:
    'Visit Thoothukudi’s best tailoring shop & ladies tailor — NALMARA FASHION. Book bridal Aari work blouses, normal & trending blouses, chudithar, long top, maxi, lehenga, kids pattu pavadai, and saree pre-pleating & box folding.',
  path: '/stitching-services',
  keywords: [
    'thoothukudi best tailoring shop',
    'best tailoring shop in thoothukudi',
    'thoothukudi best tailor',
    'best ladies tailor in thoothukudi',
    'saree pre pleating thoothukudi',
    'bridal blouse stitching thoothukudi',
    'aari work blouse thoothukudi',
  ],
  image: '/images/nalmara/hero_slide_3_aari_blouse.jpg',
});

export default function StitchingServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
