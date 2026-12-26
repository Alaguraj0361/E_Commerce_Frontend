import type { Metadata } from 'next';

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nalmarafashion.com'
).replace(/\/$/, '');

export const SITE_URL =
  rawSiteUrl === 'https://nalmarafashion.com'
    ? 'https://www.nalmarafashion.com'
    : rawSiteUrl;

export const BACKEND_API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://api.nalmarafashion.com/api'
).replace(/\/$/, '');

export const BUSINESS_INFO = {
  name: 'NALMARA FASHION',
  legalName: 'NALMARA FASHION Couture Boutique & Tailoring Studio',
  alternateNames: [
    'Nalmara Fashion Thoothukudi',
    'Nalmara Boutique & Tailoring',
    'Nalmara Sarees Tuticorin',
    'Nalmara Girls Gowns & Kids Wear Thoothukudi',
  ],
  tagline: 'Best Boutique, Saree Collections, Girls Gowns & Ladies Tailoring Shop in Thoothukudi',
  description:
    'NALMARA FASHION is Thoothukudi (Tuticorin)’s #1 designer boutique, ladies tailoring shop, girls party wear gown & dress showroom, and handpicked saree collection destination at 3rd Mile — offering trending silk, Banarasi, tissue & cotton sarees, girls party wear gowns, birthday frocks, butterfly gowns, kids pattu pavadai, bridal Aari work blouses, custom chudithar, lehenga & gown stitching, and professional saree pre-pleating & box folding.',
  streetAddress: 'Q4R8+3FC, 3rd Mile, Near Bus Stop',
  city: 'Thoothukudi',
  region: 'Tamil Nadu',
  postalCode: '628008',
  country: 'IN',
  phonePrimary: '+91-78712-07631',
  phoneSecondary: '+91-63831-63609',
  email: 'nalmarafashion@gmail.com',
  latitude: 8.7902,
  longitude: 78.1162,
  openingHours: 'Mo-Su 09:30-22:00',
  priceRange: '₹399 - ₹15,000',
  logoUrl: `${SITE_URL}/images/nalmara-logo.jpg`,
  ogBannerUrl: `${SITE_URL}/images/nalmara/hero_slide_1_purple_gown.jpg`,
  instagramUrl: 'https://www.instagram.com/nalmarafashion',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=NALMARA+FASHION+Q4R8%2B3FC+3rd+Mile+Thoothukudi+Tamil+Nadu+628008',
};

export const CORE_SEO_KEYWORDS: string[] = [
  // Primary Local Boutique Queries
  'thoothukudi best boutique',
  'best boutique in thoothukudi',
  'tuticorin best boutique',
  'best boutique in tuticorin',
  'ladies boutique in thoothukudi',
  'bridal boutique thoothukudi',
  'designer boutique thoothukudi',
  // Primary Local Tailoring & Tailor Queries
  'thoothukudi best tailoring shop',
  'best tailoring shop in thoothukudi',
  'thoothukudi best tailor',
  'best tailor in thoothukudi',
  'best ladies tailor in thoothukudi',
  'best tailor near 3rd mile thoothukudi',
  'bridal blouse tailor thoothukudi',
  'custom tailoring in thoothukudi',
  'ladies stitching centre thoothukudi',
  // Saree Collection Queries
  'trending sarees collections in thoothukudi',
  'trending saree collections in thoothukudi',
  'new model saree collections',
  'new model saree collections in thoothukudi',
  'latest saree collections in thoothukudi',
  'latest sarees in thoothukudi',
  'best saree collection spot',
  'best saree collection spot in thoothukudi',
  'best saree collections',
  'best saree collection in thoothukudi',
  'best saree shop in thoothukudi',
  'silk and designer saree collections thoothukudi',
  'pattu and festive saree collections thoothukudi',
  'soft silk sarees tamil nadu',
  'cotton and fancy saree collections thoothukudi',
  'designer sarees online tamil nadu',
  // Saree Pre-Pleating & Box Folding Queries
  'saree pre pleating',
  'saree pre pleating in thoothukudi',
  'saree prepleating thoothukudi',
  'saree box folding thoothukudi',
  'bridal saree draping tuticorin',
  'saree fall and pico thoothukudi',
  // Specific Tailoring Services Queries
  'aari work blouse thoothukudi',
  'bridal blouse stitching thoothukudi',
  'embroidery blouse stitching thoothukudi',
  'princess cut blouse tailor thoothukudi',
  'chudithar stitching thoothukudi',
  'long top maxi stitching thoothukudi',
  'saree converted long top thoothukudi',
  'saree conversion to chudithar gown',
  'pattu pavadai stitching thoothukudi',
  'kids gown stitching thoothukudi',
  'lehenga choli half saree stitching thoothukudi',
  'western dress tailoring thoothukudi',
  // Girls Gowns, Birthday Frocks & All Girls Dresses in Thoothukudi
  'girls party wear gowns in thoothukudi',
  'best girls dress shop in thoothukudi',
  'girls gowns thoothukudi',
  'birthday frocks for girls in thoothukudi',
  'kids party wear dress shop thoothukudi',
  'butterfly gown for kids thoothukudi',
  'girls ethnic wear thoothukudi',
  'girls western dress shop in thoothukudi',
  'kids pattu pavadai shop in thoothukudi',
  'baby girl birthday gown thoothukudi',
  'long gown for girls in tuticorin',
  'fancy frocks for girls thoothukudi',
  'best kids wear boutique in thoothukudi',
  'girls festive dresses tuticorin',
  'nalmara fashion',
  'nalmara fashion thoothukudi',
];

export function createPageMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  image = '/images/nalmara/hero_slide_1_purple_gown.jpg',
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const canonicalPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullImage = image.startsWith('http')
    ? image
    : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  const mergedKeywords = Array.from(new Set([...keywords, ...CORE_SEO_KEYWORDS]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${BUSINESS_INFO.name}`,
      description,
      url: `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`,
      siteName: BUSINESS_INFO.name,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: fullImage,
          width: 1024,
          height: 576,
          alt: `${title} — ${BUSINESS_INFO.name} Thoothukudi`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${BUSINESS_INFO.name}`,
      description,
      images: [fullImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function buildGlobalJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS_INFO.name,
        alternateName: BUSINESS_INFO.alternateNames,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: BUSINESS_INFO.logoUrl,
        },
        email: BUSINESS_INFO.email,
        telephone: BUSINESS_INFO.phonePrimary,
        sameAs: [BUSINESS_INFO.instagramUrl, BUSINESS_INFO.googleMapsUrl],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: BUSINESS_INFO.phonePrimary,
            contactType: 'customer service',
            areaServed: 'IN',
            availableLanguage: ['English', 'Tamil'],
          },
          {
            '@type': 'ContactPoint',
            telephone: BUSINESS_INFO.phoneSecondary,
            contactType: 'sales',
            areaServed: 'IN',
            availableLanguage: ['English', 'Tamil'],
          },
        ],
      },
      {
        '@type': ['ClothingStore', 'LocalBusiness'],
        '@id': `${SITE_URL}/#localbusiness`,
        name: `${BUSINESS_INFO.name} — Best Boutique, Tailoring Shop & Saree Collection in Thoothukudi`,
        alternateName: BUSINESS_INFO.alternateNames,
        description: BUSINESS_INFO.description,
        url: SITE_URL,
        image: [
          BUSINESS_INFO.ogBannerUrl,
          BUSINESS_INFO.logoUrl,
          `${SITE_URL}/images/nalmara/hero_slide_3_aari_blouse.jpg`,
          `${SITE_URL}/images/nalmara/hero_slide_4_silk_sarees.jpg`,
        ],
        telephone: [BUSINESS_INFO.phonePrimary, BUSINESS_INFO.phoneSecondary],
        email: BUSINESS_INFO.email,
        priceRange: BUSINESS_INFO.priceRange,
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Net Banking, Razorpay',
        hasMap: BUSINESS_INFO.googleMapsUrl,
        sameAs: [BUSINESS_INFO.instagramUrl, BUSINESS_INFO.googleMapsUrl],
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_INFO.streetAddress,
          addressLocality: BUSINESS_INFO.city,
          addressRegion: BUSINESS_INFO.region,
          postalCode: BUSINESS_INFO.postalCode,
          addressCountry: BUSINESS_INFO.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS_INFO.latitude,
          longitude: BUSINESS_INFO.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '09:30',
            closes: '22:00',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Thoothukudi' },
          { '@type': 'City', name: 'Tuticorin' },
          { '@type': 'City', name: 'Tirunelveli' },
          { '@type': 'City', name: 'Kovilpatti' },
          { '@type': 'City', name: 'Tiruchendur' },
          { '@type': 'City', name: 'Kayalpattinam' },
          { '@type': 'City', name: 'Srivaikuntam' },
          { '@type': 'State', name: 'Tamil Nadu' },
          { '@type': 'Country', name: 'India' },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5.0',
          bestRating: '5',
          worstRating: '1',
          reviewCount: '38',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Nalmara Fashion Sarees & Bespoke Tailoring Services in Thoothukudi',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Girls Party Wear Gowns, Birthday Frocks, Butterfly Gowns & Kids Dresses in Thoothukudi',
                url: `${SITE_URL}/shop?category=kids-wear`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Trending, Latest & New Model Saree Collections in Thoothukudi (Bridal, Soft Silk, Festive & Cotton Sarees)',
                url: `${SITE_URL}/shop?category=sarees`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Trending Sarees Collections in Thoothukudi',
                url: `${SITE_URL}/best-sellers`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'New Model & Latest Saree Collections in Thoothukudi',
                url: `${SITE_URL}/new-arrivals`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Best Tailoring Shop in Thoothukudi',
                url: `${SITE_URL}/stitching-services`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Bridal Aari Work & Designer Blouse Stitching in Thoothukudi',
                url: `${SITE_URL}/stitching-services/embroidery-aari-work-blouse`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Trending & Princess Cut Blouse Stitching in Thoothukudi',
                url: `${SITE_URL}/stitching-services/trending-blouse`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Saree Pre-Pleating, Box Folding & Fall-Pico Service in Thoothukudi',
                url: `${SITE_URL}/stitching-services/saree-pre-pleating`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Saree Converted Long Top, Chudithar, Maxi & Gown Stitching',
                url: `${SITE_URL}/stitching-services/saree-converted-long-top-chudithar`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Chudithar & Long Top Tailoring in Thoothukudi',
                url: `${SITE_URL}/stitching-services/chudithar`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Kids Pattu Pavadai, Kids Gown & Lehenga Stitching in Thoothukudi',
                url: `${SITE_URL}/stitching-services/pattu-pavadai`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Lehenga Choli & Half Saree Stitching in Thoothukudi',
                url: `${SITE_URL}/stitching-services/lehenga`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Thoothukudi Boutique Store & Location Map',
                url: `${SITE_URL}/contact#boutique-map`,
              },
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS_INFO.name,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/shop?search={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which is the best boutique and tailoring shop in Thoothukudi for sarees, girls dresses, and bridal blouses?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NALMARA FASHION at Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi 628008 is a top-rated 5.0-star boutique, saree showroom, girls dress store, and ladies tailoring studio open daily from 9:30 AM to 10:00 PM.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where can I buy the best trending silk, Banarasi, soft silk, and cotton saree collections in Thoothukudi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NALMARA FASHION in Thoothukudi offers curated trending saree collections including Kanchipuram cotton-silk double border sarees, Vairaoosi soft silk sarees, Banarasi zari silk sarees, mirror-work tissue peacock sarees, georgette sarees, and bridal weaves both in-store at 3rd Mile and online at www.nalmarafashion.com.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where can I buy girls party wear gowns, birthday frocks, and kids dresses in Thoothukudi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NALMARA FASHION in Thoothukudi stocks adorable girls party wear gowns, sparkle gowns, butterfly gowns, coat-model gowns, birthday frocks, and South Indian kids pattu pavadai starting from ₹399 with soft breathable cotton lining for all-day comfort.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you stitch custom girls gowns, birthday dresses, and kids pattu pavadai in Thoothukudi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! Our master tailors in Thoothukudi custom-stitch girls party gowns, layered birthday frocks, kids lehengas, and traditional box-pleat pattu pavadai sattai with pure cotton lining and growth tucks tailored to your child’s exact measurements.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which is the best ladies tailor in Thoothukudi for bridal Aari work and designer blouse stitching?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NALMARA FASHION is widely trusted as one of the best ladies tailors in Thoothukudi for hand Aari work bridal blouses, zardozi embroidery, princess-cut, padded, boat-neck, and puff-sleeve designer blouses with exact fit guarantee and 2–5 day express stitching.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you provide Saree Pre-Pleating, Box Folding, and Fall-Pico service in Thoothukudi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! Nalmara Fashion offers professional saree pre-pleating, steam-ironed razor-crisp box folding, fall & pico edging, and silk kuchu tassels in Thoothukudi so your bridal or festive saree is ready to drape in 2 minutes.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I convert my old silk saree into a designer long top, gown, or chudithar in Thoothukudi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! Nalmara Fashion specializes in saree-to-long-top, flared maxi gown, Anarkali, lehenga, and chudithar conversion in Thoothukudi, preserving zari borders beautifully with soft cotton lining.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I send blouse or dress measurements on WhatsApp for custom stitching?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! You can share your reference neck designs, gown styles, or measurement details on WhatsApp (+91 78712 07631 / +91 63831 63609) and our Thoothukudi master tailors will craft your outfit to your exact fit.',
            },
          },
          {
            '@type': 'Question',
            name: 'What types of stitching services does Nalmara Fashion boutique in Thoothukudi offer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We stitch Normal & Trending Blouses, Bridal Aari & Zardozi Blouses, Chudithar, Salwar Suits, Long Tops, Maxis, Party Gowns, Lehenga Cholis, Half Sarees, Western Dresses, Saree-Converted Gowns, and Kids Pattu Pavadai & Frocks.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much does blouse stitching, chudithar stitching, or girls gown shopping cost at Nalmara Fashion?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our boutique offers transparent, pocket-friendly pricing — girls party wear gowns start from ₹399, curated silk & fancy sarees range from ₹599 to ₹15,000, and custom stitching services are priced clearly on www.nalmarafashion.com/stitching-services.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you deliver sarees, girls gowns, and stitched outfits across Tamil Nadu and India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! We deliver across Thoothukudi, Tirunelveli, Kovilpatti, Tiruchendur, Chennai, Madurai, Coimbatore, and Pan-India in 2–5 business days with free delivery on orders above ₹2,999, plus Cash on Delivery (COD) and Razorpay UPI payment.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where is Nalmara Fashion boutique located in Thoothukudi and what are the shop timings?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NALMARA FASHION is located at Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, Tamil Nadu 628008. We are open 7 days a week from 9:30 AM to 10:00 PM. Call or WhatsApp +91 78712 07631 or +91 63831 63609.',
            },
          },
        ],
      },
    ],
  };
}
