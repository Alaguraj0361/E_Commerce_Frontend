import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function getDiscountPercentage(original: number, current: number): number {
  if (!original || original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}

export function truncateText(text: string, length: number = 60): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + '...';
}

export function getGuestId(): string {
  if (typeof window === 'undefined') return 'guest-session';
  let guestId = localStorage.getItem('ecommerce_guest_id');
  if (!guestId) {
    guestId = 'guest_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    localStorage.setItem('ecommerce_guest_id', guestId);
  }
  return guestId;
}

const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') ||
  'https://api.nalmarafashion.com';

export function resolveMediaUrl(rawUrl?: string, fallback: string = '/images/nalmara/hd/cat_sarees_hd.jpg'): string {
  if (!rawUrl || typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('/images/')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('/uploads/')) {
    return `${BACKEND_ORIGIN}${trimmed}`;
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export const NALMARA_WHATSAPP_NUMBER = '917871207631';
export const NALMARA_STITCHING_WHATSAPP_NUMBER = '916383163609';

export function getProductEffectiveStock(product: {
  stock?: number;
  variants?: Array<{ stock?: number }>;
}): number {
  if (Array.isArray(product.variants) && product.variants.length > 0) {
    return product.variants.reduce((sum, v) => sum + (Number(v.stock) || 0), 0);
  }
  return Number(product.stock) || 0;
}

export function isProductOutOfStock(product: {
  stock?: number;
  variants?: Array<{ stock?: number }>;
}): boolean {
  return getProductEffectiveStock(product) <= 0;
}

export function buildProductShareUrl(slug: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/product/${slug}`;
  }
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://nalmarafashion.com';
  return `${siteUrl.replace(/\/$/, '')}/product/${slug}`;
}

export function buildWhatsAppEnquiryUrl(params: {
  name: string;
  slug: string;
  price: number;
  sku?: string;
  variantLabel?: string;
  isOutOfStock?: boolean;
}): string {
  const productUrl = buildProductShareUrl(params.slug);
  const outOfStock = params.isOutOfStock !== false;
  const lines = [
    outOfStock
      ? 'Hi Nalmara Fashion! I would like to enquire about this out-of-stock product:'
      : 'Hi Nalmara Fashion! I have a question about sizing or custom stitching for this product:',
    `• Product: ${params.name}`,
    params.sku ? `• SKU: ${params.sku}` : '',
    params.variantLabel ? `• Selected Option: ${params.variantLabel}` : '',
    `• Price: ${formatCurrency(params.price)}`,
    `• Link: ${productUrl}`,
    outOfStock
      ? 'Please let me know about restock availability or custom order options.'
      : 'Please help me with sizing, fabric details, or custom tailoring options.',
  ].filter(Boolean);

  return `https://wa.me/${NALMARA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export async function shareProductLink(params: {
  name: string;
  slug: string;
  price: number;
}): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  const url = buildProductShareUrl(params.slug);
  const shareText = `Check out "${params.name}" (${formatCurrency(params.price)}) at Nalmara Fashion`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `${params.name} | Nalmara Fashion`,
        text: shareText,
        url,
      });
      return 'shared';
    } catch (err: any) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return 'copied';
    }
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return 'copied';
    }
  } catch {
    return 'failed';
  }
  return 'failed';
}

