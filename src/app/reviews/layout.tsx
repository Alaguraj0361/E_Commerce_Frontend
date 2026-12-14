import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: '5.0★ Customer Reviews | Top Rated Boutique & Tailoring Shop in Thoothukudi',
  description:
    'Read verified Google reviews & customer testimonials for NALMARA FASHION in Thoothukudi — praised for bridal blouse fitting, Aari work, curated saree collections & on-time delivery.',
  path: '/reviews',
  keywords: [
    'nalmara fashion reviews thoothukudi',
    'best rated tailor in thoothukudi',
    'best saree shop reviews thoothukudi',
  ],
});

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
