import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '../../lib/seo';
import ShopPageClient from './ShopPageClient';

type SearchParamsInput = Promise<{ [key: string]: string | string[] | undefined }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const params = await searchParams;
  const rawCategory = Array.isArray(params?.category)
    ? params.category[0]
    : params?.category;
  const category = typeof rawCategory === 'string' ? rawCategory.trim().toLowerCase() : '';

  if (category === 'sarees') {
    return createPageMetadata({
      title: 'Best Sarees Collections in Thoothukudi | Trending Silk, Designer & Daily Wear Sarees',
      description:
        'Explore the best sarees collections in Thoothukudi at NALMARA FASHION. Shop soft silk, bridal zari, tissue, organza, fancy & daily wear cotton sarees with fast Tamil Nadu delivery.',
      path: '/shop?category=sarees',
      keywords: [
        'best sarees collections in thoothukudi',
        'trending sarees collections in thoothukudi',
        'silk sarees shop in thoothukudi',
        'new model saree collections',
        'latest saree collections in thoothukudi',
        'best saree shop in thoothukudi',
      ],
      image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
    });
  }

  if (category === 'kids-wear') {
    return createPageMetadata({
      title: 'Kids Wear & Girls Party Wear Gowns in Thoothukudi | Butterfly Gowns & Birthday Dresses',
      description:
        'Shop adorable girls party wear gowns, butterfly gowns, birthday frocks & festive kids wear in Thoothukudi at NALMARA FASHION. Affordable boutique prices & express Tamil Nadu delivery.',
      path: '/shop?category=kids-wear',
      keywords: [
        'kids wear shop in thoothukudi',
        'girls party wear gowns in thoothukudi',
        'birthday frocks for girls thoothukudi',
        'butterfly gown for girls',
        'best girls dress shop in thoothukudi',
      ],
      image: '/images/nalmara/hero_slide_1_purple_gown.jpg',
    });
  }

  if (category) {
    const label = category
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    return createPageMetadata({
      title: `${label} Collection in Thoothukudi | NALMARA FASHION Boutique`,
      description: `Shop curated ${label.toLowerCase()} collections in Thoothukudi at NALMARA FASHION. Handpicked boutique quality with fast Tamil Nadu delivery.`,
      path: `/shop?category=${encodeURIComponent(category)}`,
      image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
    });
  }

  return createPageMetadata({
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
}

export default function ShopPage() {
  return <ShopPageClient />;
}
