import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';
import StitchingServicesClient from './StitchingServicesClient';

type SearchParamsInput = Promise<{ [key: string]: string | string[] | undefined }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const params = await searchParams;
  const rawGroup = Array.isArray(params?.group) ? params.group[0] : params?.group;
  const group = typeof rawGroup === 'string' ? rawGroup.trim().toLowerCase() : '';

  if (group === 'blouse-varieties') {
    return createPageMetadata({
      title: 'Blouse Stitching & Bridal Aari Work Blouse Tailor in Thoothukudi | Normal & Trending Blouses',
      description:
        'Book custom normal blouse, trending designer blouse, bridal blouse & hand Aari work embroidery stitching in Thoothukudi at NALMARA FASHION. Master tailor fit with pure cotton lining.',
      path: '/stitching-services?group=blouse-varieties',
      keywords: [
        'blouse stitching in thoothukudi',
        'bridal blouse stitching thoothukudi',
        'aari work blouse thoothukudi',
        'trending blouse models thoothukudi',
        'best ladies tailor in thoothukudi',
      ],
      image: '/images/nalmara/hero_slide_3_aari_blouse.jpg',
    });
  }

  if (group === 'traditional-party-wear') {
    return createPageMetadata({
      title: 'Chudithar, Gown, Lehenga & Saree Pre-Pleating Tailor in Thoothukudi',
      description:
        'Custom chudithar, long top, maxi, party gown, bridal lehenga, saree-to-dress conversion & saree pre-pleating box folding in Thoothukudi at NALMARA FASHION.',
      path: '/stitching-services?group=traditional-party-wear',
      keywords: [
        'chudithar stitching in thoothukudi',
        'gown stitching thoothukudi',
        'lehenga stitching thoothukudi',
        'saree pre pleating thoothukudi',
        'best tailoring shop in thoothukudi',
      ],
      image: '/images/nalmara/hero_slide_3_aari_blouse.jpg',
    });
  }

  if (group === 'childrens-wear') {
    return createPageMetadata({
      title: 'Kids Gown, Pattu Pavadai & Girls Dress Stitching in Thoothukudi',
      description:
        'Custom kids birthday gowns, pattu pavadai, kids lehenga & girls western dress stitching in Thoothukudi at NALMARA FASHION with soft pure cotton lining.',
      path: '/stitching-services?group=childrens-wear',
      keywords: [
        'kids gown stitching thoothukudi',
        'pattu pavadai stitching thoothukudi',
        'girls dress tailor thoothukudi',
        'kids wear boutique thoothukudi',
      ],
      image: '/images/nalmara/hero_slide_1_purple_gown.jpg',
    });
  }

  return createPageMetadata({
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
}

export default function StitchingServicesPage() {
  return <StitchingServicesClient />;
}
