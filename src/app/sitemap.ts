import { MetadataRoute } from 'next';
import { STITCHING_SERVICES_CONFIG } from '../data/stitchingServicesData';
import { BLOG_ARTICLES } from '../data/blogArticles';
import { BACKEND_API_URL, SITE_URL } from '../lib/seo';

export const revalidate = 1800;

function isTestOrHiddenProduct(item: any): boolean {
  if (!item || typeof item.slug !== 'string') return true;
  if (item.isActive === false) return true;
  const slug = item.slug.trim().toLowerCase();
  const name = String(item.name || '').trim().toLowerCase();
  const sku = String(item.sku || '').trim().toUpperCase();
  const price = Number(item.price);
  if (!slug || slug === 'testing' || slug.startsWith('test-')) return true;
  if (name === 'testing' || sku === 'TEST-1RS') return true;
  if (!Number.isNaN(price) && price <= 1) return true;
  return false;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Only high-value, canonical, indexable storefront pages (no redirect pages or utility/legal pages)
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/shop`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${SITE_URL}/shop?category=sarees`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${SITE_URL}/shop?category=kids-wear`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${SITE_URL}/stitching-services`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_URL}/stitching-services?group=blouse-varieties`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/stitching-services?group=traditional-party-wear`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/stitching-services?group=childrens-wear`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/reviews`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
  ];

  const stitchingRoutes: MetadataRoute.Sitemap = STITCHING_SERVICES_CONFIG.map((service) => ({
    url: `${SITE_URL}/stitching-services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Only include REAL active products from live MongoDB (never fake fallback demo products or test items)
  const productRoutes: MetadataRoute.Sitemap = [];
  const seenSlugs = new Set<string>();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${BACKEND_API_URL}/products?limit=200`, {
      signal: controller.signal,
      next: { revalidate: 1800 },
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const json = await res.json();
      const items = json?.data?.products || json?.data || [];
      if (Array.isArray(items)) {
        for (const item of items) {
          if (isTestOrHiddenProduct(item)) continue;
          const cleanSlug = item.slug.trim();
          if (seenSlugs.has(cleanSlug)) continue;
          seenSlugs.add(cleanSlug);
          productRoutes.push({
            url: `${SITE_URL}/product/${cleanSlug}`,
            lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
            changeFrequency: 'weekly',
            priority: 0.85,
          });
        }
      }
    }
  } catch {
    // Skip product URLs if backend is temporarily unreachable during build
  }

  return [...coreRoutes, ...stitchingRoutes, ...productRoutes, ...blogRoutes];
}
