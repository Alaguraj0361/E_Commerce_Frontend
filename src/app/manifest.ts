import { MetadataRoute } from 'next';
import { BUSINESS_INFO } from '../lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BUSINESS_INFO.name} — Thoothukudi Best Boutique & Tailoring Studio`,
    short_name: 'NALMARA FASHION',
    description: BUSINESS_INFO.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFDF8',
    theme_color: '#720156',
    icons: [
      {
        src: '/images/nalmara-logo.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
