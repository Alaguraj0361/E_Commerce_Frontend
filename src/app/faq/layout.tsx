import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'FAQs — Silk Sarees, Custom Tailoring & Saree Pre-Pleating in Thoothukudi',
  description:
    'Frequently asked questions about NALMARA FASHION Thoothukudi: bridal blouse stitching, saree pre-pleating & box folding, WhatsApp measurements, COD & Tamil Nadu delivery.',
  path: '/faq',
  keywords: [
    'saree pre pleating thoothukudi faq',
    'tailoring shop thoothukudi questions',
    'best saree collections thoothukudi',
  ],
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
