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

  const idempotencyKey =
    typeof body === 'object' &&
    body !== null &&
    'idempotencyKey' in body &&
    typeof (body as { idempotencyKey: unknown }).idempotencyKey === 'string' &&
    (body as { idempotencyKey: string }).idempotencyKey.trim().length > 0
      ? (body as { idempotencyKey: string }).idempotencyKey.trim().slice(0, 128)
      : crypto.randomUUID();

  if (!/^\d{8}$/.test(pin)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter all eight numbers.' },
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

    // Record successful unlock event in private Supabase table (idempotent)
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseKey) {
      await fetch(
        `${supabaseUrl.replace(/\/$/, '')}/rest/v1/unlock_events?on_conflict=idempotency_key`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Prefer: 'resolution=ignore-duplicates,return=minimal',
          },
          body: JSON.stringify({ idempotency_key: idempotencyKey }),
        }
      ).catch((err) => console.error('Unlock event logging error:', err));
    }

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
