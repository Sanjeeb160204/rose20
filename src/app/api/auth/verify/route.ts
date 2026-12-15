import { NextRequest, NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionTtlSeconds,
  verifyPasscode,
} from '@/lib/auth';
import {
  checkRateLimit,
  clearFailedAttempts,
  getClientIdentifier,
  recordFailedAttempt,
} from '@/lib/rateLimit';

export async function POST(request: NextRequest) {
  const clientId = getClientIdentifier(request.headers);
  const limit = checkRateLimit(clientId);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many gentle tries. Please wait ${limit.retryAfterSeconds} seconds.`,
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request.' },
      { status: 400 }
    );
  }

  const pin =
    typeof body === 'object' && body !== null && 'pin' in body
      ? String((body as { pin: unknown }).pin)
      : '';

  if (!/^\d{6}$/.test(pin)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter all six numbers.' },
      { status: 400 }
    );
  }

  try {
    const valid = await verifyPasscode(pin);
    if (!valid) {
      const attempt = recordFailedAttempt(clientId);
      return NextResponse.json(
        {
          ok: false,
          error: attempt.locked
            ? `Too many tries. Please wait ${attempt.retryAfterSeconds} seconds.`
            : 'That is not quite the secret. Please try again.',
          retryAfterSeconds: attempt.retryAfterSeconds,
        },
        { status: attempt.locked ? 429 : 401 }
      );
    }

    clearFailedAttempts(clientId);
    const token = createSessionToken();
    const response = NextResponse.json({ ok: true });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: getSessionTtlSeconds(),
    });

    return response;
  } catch (err) {
    console.error('Passcode verification error:', err);
    return NextResponse.json(
      { ok: false, error: 'The door lock is temporarily unavailable.' },
      { status: 500 }
    );
  }
}
