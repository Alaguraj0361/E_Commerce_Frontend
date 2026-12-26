import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'FAQs — Sarees, Girls Gowns, Custom Tailoring & Boutique in Thoothukudi',
  description:
    'Answers to all your questions about NALMARA FASHION Thoothukudi: best saree collections, girls party wear gowns & kids frocks, bridal Aari blouse stitching, saree pre-pleating & box folding, WhatsApp measurements, COD & delivery.',
  path: '/faq',
  keywords: [
    'best saree shop in thoothukudi faq',
    'girls party wear gowns thoothukudi questions',
    'saree pre pleating thoothukudi faq',
    'best ladies tailor in thoothukudi questions',
    'best boutique in thoothukudi faq',
  ],
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
