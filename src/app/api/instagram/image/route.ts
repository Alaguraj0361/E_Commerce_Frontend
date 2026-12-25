import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_EXACT_OR_SUFFIX_HOSTS = ['cdninstagram.com', 'fbcdn.net', 'instagram.com'];
const ALLOWED_IMAGE_MIME_RE = /^image\/(jpeg|jpg|png|webp|avif|gif)(;|$)/i;

function isAllowedInstagramHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return ALLOWED_EXACT_OR_SUFFIX_HOSTS.some(
    (allowed) => host === allowed || host.endsWith(`.${allowed}`)
  );
}

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get('url');
  if (!rawUrl || rawUrl.length > 2048) {
    return new NextResponse('Missing or invalid url parameter', { status: 400 });
  }

  try {
    const parsed = new URL(rawUrl);

    if (parsed.protocol !== 'https:') {
      return new NextResponse('Only HTTPS URLs are permitted', { status: 403 });
    }

    if (!isAllowedInstagramHost(parsed.hostname)) {
      return new NextResponse('Forbidden host', { status: 403 });
    }

    const upstream = await fetch(parsed.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Referer: 'https://www.instagram.com/',
        Accept: 'image/avif,image/webp,image/apng,image/*;q=0.8',
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    });

    if (upstream.status >= 300 && upstream.status < 400) {
      return new NextResponse('Redirects are not allowed', { status: 403 });
    }

    if (!upstream.ok) {
      return new NextResponse('Failed to fetch upstream image', { status: upstream.status });
    }

    const contentType = (upstream.headers.get('content-type') || '').trim();
    if (!ALLOWED_IMAGE_MIME_RE.test(contentType)) {
      return new NextResponse('Upstream response is not a permitted image type', { status: 415 });
    }

    const arrayBuffer = await upstream.arrayBuffer();

    return new NextResponse(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType.split(';')[0],
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; sandbox",
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  } catch {
    return new NextResponse('Error proxying Instagram image', { status: 500 });
  }
}

