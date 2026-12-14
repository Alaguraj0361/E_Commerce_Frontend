import React from 'react';
import type { Metadata } from 'next';
import { getStitchingServiceBySlug } from '../../../data/stitchingServicesData';
import { BUSINESS_INFO, SITE_URL, createPageMetadata } from '../../../lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getStitchingServiceBySlug(slug);

  if (!service) {
    return createPageMetadata({
      title: 'Custom Ladies Tailoring & Boutique Stitching in Thoothukudi',
      description:
        'Bespoke ladies tailoring in Thoothukudi for bridal blouses, saree pre-pleating, chudithars, long tops, lehengas & kids ethnic wear.',
      path: `/stitching-services/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${service.name} in Thoothukudi | Best Tailor & Boutique`,
    description: `${service.name} at ${BUSINESS_INFO.name} (3rd Mile, Thoothukudi). ${service.description} Ready in ${service.turnaround}.`,
    path: `/stitching-services/${service.slug}`,
    keywords: [
      `${service.name.toLowerCase()} thoothukudi`,
      `${service.shortName.toLowerCase()} tailor thoothukudi`,
      `${service.shortName.toLowerCase()} stitching tuticorin`,
      'thoothukudi best tailor',
      'thoothukudi best tailoring shop',
      'best boutique in thoothukudi',
    ],
    image: service.image,
  });
}

export default async function IndividualStitchingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getStitchingServiceBySlug(slug);

  const serviceJsonLd = service
    ? {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `${service.name} — Thoothukudi`,
        serviceType: service.name,
        description: service.description,
        url: `${SITE_URL}/stitching-services/${service.slug}`,
        image: service.image.startsWith('http') ? service.image : `${SITE_URL}${service.image}`,
        provider: {
          '@type': 'ClothingStore',
          '@id': `${SITE_URL}/#localbusiness`,
          name: BUSINESS_INFO.name,
          telephone: BUSINESS_INFO.phonePrimary,
          address: {
            '@type': 'PostalAddress',
            streetAddress: BUSINESS_INFO.streetAddress,
            addressLocality: BUSINESS_INFO.city,
            addressRegion: BUSINESS_INFO.region,
            postalCode: BUSINESS_INFO.postalCode,
            addressCountry: BUSINESS_INFO.country,
          },
        },
        areaServed: [
          { '@type': 'City', name: 'Thoothukudi' },
          { '@type': 'City', name: 'Tuticorin' },
          { '@type': 'State', name: 'Tamil Nadu' },
        ],
      }
    : null;

  return (
    <>
      {serviceJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
      )}
      {children}
    </>
  );
}
