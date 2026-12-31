import React from 'react';
import type { Metadata } from 'next';
import { findShowcaseProductBySlug } from '../../../data/showcaseProductsData';
import {
  BACKEND_API_URL,
  BUSINESS_INFO,
  SITE_URL,
  createPageMetadata,
} from '../../../lib/seo';
import type { Product } from '../../../types';

async function loadLiveProductForSeo(slug: string): Promise<Product | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    const res = await fetch(`${BACKEND_API_URL}/products/slug/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    clearTimeout(timeout);
    if (res.ok) {
      const json = await res.json();
      if (json?.success && json.data) {
        return json.data as Product;
      }
    }
  } catch {
    // Network timeout or backend unreachable
  }
  return null;
}

function isNonIndexableProduct(slug: string, product: Product | null): boolean {
  const cleanSlug = (slug || '').trim().toLowerCase();
  if (!product) return true;
  if (product.isActive === false) return true;
  if (cleanSlug === 'testing' || cleanSlug.startsWith('test-')) return true;
  if (String(product.name || '').trim().toLowerCase() === 'testing') return true;
  if (String(product.sku || '').trim().toUpperCase() === 'TEST-1RS') return true;
  if (Number(product.price) <= 1) return true;
  return false;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const liveProduct = await loadLiveProductForSeo(slug);

  if (isNonIndexableProduct(slug, liveProduct)) {
    const fallback = liveProduct || findShowcaseProductBySlug(slug);
    return createPageMetadata({
      title: fallback?.name
        ? `${fallback.name} | NALMARA FASHION`
        : 'Product Not Available | NALMARA FASHION',
      description:
        'Explore live silk sarees, kids party wear gowns, and bespoke tailoring collections at NALMARA FASHION, Thoothukudi.',
      path: `/product/${slug}`,
      noIndex: true,
    });
  }

  const product = liveProduct!;

  const categoryName =
    typeof product.category === 'object' && product.category?.name
      ? product.category.name
      : 'Ethnic Couture';
  const rawImg = product.images?.[0]?.url || '/images/nalmara/hero_slide_4_silk_sarees.jpg';
  const resolvedImg = rawImg.startsWith('/uploads/')
    ? `${BACKEND_API_URL.replace(/\/api$/, '')}${rawImg}`
    : rawImg;

  const desc =
    product.shortDescription ||
    product.description?.slice(0, 155) ||
    `Shop ${product.name} (${categoryName}) at NALMARA FASHION — Thoothukudi's best boutique & saree collection.`;

  return createPageMetadata({
    title: `${product.name} — ${categoryName} | Shop in Thoothukudi`,
    description: desc,
    path: `/product/${product.slug}`,
    keywords: [
      product.name.toLowerCase(),
      `${categoryName.toLowerCase()} thoothukudi`,
      'best saree collection in thoothukudi',
      'thoothukudi best boutique',
    ],
    image: resolvedImg,
  });
}

export default async function ProductDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await loadLiveProductForSeo(slug);

  let productJsonLd: Record<string, unknown> | null = null;
  if (product && !isNonIndexableProduct(slug, product)) {
    const rawImg = product.images?.[0]?.url || '/images/nalmara/hero_slide_4_silk_sarees.jpg';
    const fullImg = rawImg.startsWith('http')
      ? rawImg
      : rawImg.startsWith('/uploads/')
      ? `${BACKEND_API_URL.replace(/\/api$/, '')}${rawImg}`
      : `${SITE_URL}${rawImg.startsWith('/') ? rawImg : `/${rawImg}`}`;

    productJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.shortDescription || product.description,
      sku: product.sku,
      image: [fullImg],
      brand: {
        '@type': 'Brand',
        name: BUSINESS_INFO.name,
      },
      offers: {
        '@type': 'Offer',
        url: `${SITE_URL}/product/${product.slug}`,
        priceCurrency: 'INR',
        price: product.price,
        availability:
          (Number(product.stock) || 0) > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        seller: {
          '@type': 'Organization',
          name: BUSINESS_INFO.name,
        },
      },
      ...(product.rating > 0
        ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: Number(product.rating).toFixed(1),
              reviewCount: Math.max(1, Number(product.reviewCount) || 1),
            },
          }
        : {}),
    };
  }

  return (
    <>
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      {children}
    </>
  );
}
