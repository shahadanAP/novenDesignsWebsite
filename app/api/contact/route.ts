import { NextRequest, NextResponse } from 'next/server';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

type RateLimitEntry = { count: number; resetAt: number };

const globalForRateLimit = globalThis as typeof globalThis & {
  __contactRateLimit?: Map<string, RateLimitEntry>;
};

const rateLimitStore = globalForRateLimit.__contactRateLimit ?? new Map<string, RateLimitEntry>();
if (!globalForRateLimit.__contactRateLimit) {
  globalForRateLimit.__contactRateLimit = rateLimitStore;
}

const ALLOWED_BUDGETS = new Set(['$700 - $800', '$800 - $900', '$900 - $1,000', '$1,000+']);
const ALLOWED_SERVICES = new Set(['Custom Design', 'Custom Email Setup', 'Emailing System', 'AI Quote Generator']);
const ALLOWED_IMAGE_PACKAGES = new Set([
  '1-5 Images - $25/image',
  '6-20 Images - $20/image',
  '21-50 Images - $15/image',
  '51+ Images - $10/image',
  '',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getClientIp = (req: NextRequest) => {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
};

const isRateLimited = (ip: string) => {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { limited: false, remaining: RATE_LIMIT_MAX - 1, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return { limited: true, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return { limited: false, remaining: RATE_LIMIT_MAX - entry.count, resetAt: entry.resetAt };
};

const isAllowedOrigin = (req: NextRequest) => {
  const origin = req.headers.get('origin');
  if (!origin) return true;

  const requestOrigin = req.nextUrl.origin;
  const allowedFromEnv = process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : [];
  const allowed = new Set([requestOrigin, ...allowedFromEnv]);
  return allowed.has(origin);
};

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const contentType = req.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json({ ok: false }, { status: 415 });
  }

  const ip = getClientIp(req);
  const rate = isRateLimited(ip);

  if (rate.limited) {
    return NextResponse.json(
      { ok: false, message: 'Too many requests' },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT_MAX.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': Math.ceil(rate.resetAt / 1000).toString(),
        },
      }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const company = String(body.company || '').trim();
  const budget = String(body.budget || '').trim();
  const message = String(body.message || '').trim();
  const services = Array.isArray(body.services) ? body.services.map(String) : [];
  const imagePackage = String(body.imagePackage || '').trim();
  const honeypot = String(body.website || '').trim();

  if (honeypot) {
    return NextResponse.json(
      { ok: true },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT_MAX.toString(),
          'X-RateLimit-Remaining': rate.remaining.toString(),
          'X-RateLimit-Reset': Math.ceil(rate.resetAt / 1000).toString(),
        },
      }
    );
  }

  const isValidName = name.length >= 1 && name.length <= 100;
  const isValidEmail = EMAIL_REGEX.test(email);
  const isValidPhone = phone.length <= 30;
  const isValidCompany = company.length <= 100;
  const isValidBudget = ALLOWED_BUDGETS.has(budget);
  const isValidMessage = message.length <= 2000;
  const hasValidServices = services.every((service: string) => ALLOWED_SERVICES.has(service));
  const isValidImagePackage = ALLOWED_IMAGE_PACKAGES.has(imagePackage);

  if (
    !isValidName ||
    !isValidEmail ||
    !isValidPhone ||
    !isValidCompany ||
    !isValidBudget ||
    !isValidMessage ||
    !hasValidServices ||
    !isValidImagePackage
  ) {
    return NextResponse.json(
      { ok: false },
      {
        status: 400,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT_MAX.toString(),
          'X-RateLimit-Remaining': rate.remaining.toString(),
          'X-RateLimit-Reset': Math.ceil(rate.resetAt / 1000).toString(),
        },
      }
    );
  }

  return NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: {
        'X-RateLimit-Limit': RATE_LIMIT_MAX.toString(),
        'X-RateLimit-Remaining': rate.remaining.toString(),
        'X-RateLimit-Reset': Math.ceil(rate.resetAt / 1000).toString(),
      },
    }
  );
}

export function GET() {
  return NextResponse.json({ ok: false }, { status: 405 });
}
