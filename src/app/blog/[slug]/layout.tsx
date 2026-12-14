import React from 'react';
import type { Metadata } from 'next';
import { getBlogArticleBySlug } from '../../../data/blogArticles';
import { BUSINESS_INFO, SITE_URL, createPageMetadata } from '../../../lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return createPageMetadata({
      title: 'Fashion & Tailoring Journal | NALMARA FASHION Thoothukudi',
      description:
        'Style guides for silk sarees, bridal Aari blouses, and saree pre-pleating in Thoothukudi.',
      path: `/blog/${slug}`,
    });
  }

  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    image: article.image,
  });
}

export default async function BlogDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  const articleJsonLd = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: article.image.startsWith('http') ? article.image : `${SITE_URL}${article.image}`,
        author: {
          '@type': 'Organization',
          name: BUSINESS_INFO.name,
        },
        publisher: {
          '@type': 'Organization',
          name: BUSINESS_INFO.name,
          logo: {
            '@type': 'ImageObject',
            url: BUSINESS_INFO.logoUrl,
          },
        },
        mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
      }
    : null;

  return (
    <>
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}
      {children}
    </>
  );
}
