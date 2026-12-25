import { NextRequest, NextResponse } from 'next/server';

const LOCAL_BACKEND = 'http://localhost:5000/api';
const CLOUD_BACKEND =
  process.env.NEXT_PUBLIC_API_URL && !process.env.NEXT_PUBLIC_API_URL.includes('localhost:5000')
    ? process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '')
    : 'https://api.nalmarafashion.com/api';

function isValidProxySegments(segments: string[]): boolean {
  if (!Array.isArray(segments) || segments.length === 0) return false;
  for (const seg of segments) {
    let decoded = seg;
    try {
      decoded = decodeURIComponent(seg);
    } catch {
      return false;
    }
    if (
      !decoded ||
      decoded === '.' ||
      decoded === '..' ||
      decoded.includes('..') ||
      decoded.includes('\\') ||
      decoded.includes('/') ||
      decoded.includes('\0') ||
      /^https?:/i.test(decoded)
    ) {
      return false;
    }
  }
  return true;
}

function buildProxyResponse(res: Response, body: ArrayBuffer): NextResponse {
  const responseHeaders = new Headers();
  const contentType = res.headers.get('content-type');
  if (contentType) {
    responseHeaders.set('Content-Type', contentType);
  }
  responseHeaders.set('X-Content-Type-Options', 'nosniff');

  // Preserve multiple Set-Cookie headers intact
  const getSetCookie = (res.headers as any).getSetCookie;
  if (typeof getSetCookie === 'function') {
    for (const cookie of getSetCookie.call(res.headers)) {
      responseHeaders.append('Set-Cookie', cookie);
    }
  } else {
    const singleCookie = res.headers.get('set-cookie');
    if (singleCookie) responseHeaders.append('Set-Cookie', singleCookie);
  }

  return new NextResponse(body, {
    status: res.status,
    headers: responseHeaders,
  });
}

async function handleProxy(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  if (!isValidProxySegments(path || [])) {
    return NextResponse.json(
      { success: false, message: 'Invalid proxy path' },
      { status: 400 }
    );
  }

  const subPath = path.map((seg) => encodeURIComponent(seg)).join('/');
  const search = req.nextUrl.search || '';
  const method = req.method;

  const forwardHeaders: Record<string, string> = {};
  const contentType = req.headers.get('content-type');
  if (contentType) forwardHeaders['Content-Type'] = contentType;

  const authHeader = req.headers.get('authorization');
  if (authHeader) forwardHeaders['Authorization'] = authHeader;

  const guestId = req.headers.get('x-guest-id');
  if (guestId) forwardHeaders['x-guest-id'] = guestId;

  const cookieHeader = req.headers.get('cookie');
  if (cookieHeader) forwardHeaders['Cookie'] = cookieHeader;

  // Forward real client IP so backend rate limiters do not penalize all shoppers on one egress IP
  const forwardedFor = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip');
  if (forwardedFor) {
    forwardHeaders['X-Forwarded-For'] = forwardedFor;
  }

  let bodyBuffer: ArrayBuffer | undefined;
  if (method !== 'GET' && method !== 'HEAD') {
    try {
      const buf = await req.arrayBuffer();
      if (buf.byteLength > 0) bodyBuffer = buf;
    } catch {
      bodyBuffer = undefined;
    }
  }

  // 1. Try Local Backend ONLY in local development (never probe localhost in production)
  if (process.env.NODE_ENV === 'development') {
    try {
      const localUrl = `${LOCAL_BACKEND}/${subPath}${search}`;
      const res = await fetch(localUrl, {
        method,
        headers: forwardHeaders,
        body: bodyBuffer,
        signal: AbortSignal.timeout(900),
        cache: 'no-store',
      });
      const data = await res.arrayBuffer();
      return buildProxyResponse(res, data);
    } catch {
      // Local port 5000 is not running; proceed to live Cloud Backend
    }
  }

  // 2. Forward to Live Cloud Backend
  try {
    const cloudUrl = `${CLOUD_BACKEND}/${subPath}${search}`;
    const res = await fetch(cloudUrl, {
      method,
      headers: forwardHeaders,
      body: bodyBuffer,
      signal: AbortSignal.timeout(30000),
      cache: 'no-store',
    });

    const data = await res.arrayBuffer();
    return buildProxyResponse(res, data);
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        data: [],
        message: error?.message || 'Failed to connect to backend API',
      },
      { status: 502 }
    );
  }
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return handleProxy(req, ctx);
}

export async function POST(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return handleProxy(req, ctx);
}

export async function PUT(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return handleProxy(req, ctx);
}

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return handleProxy(req, ctx);
}

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return handleProxy(req, ctx);
}
