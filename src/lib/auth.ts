import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'moon_roses_session';

const DEFAULT_TTL_SECONDS = 86400; // 24 hours

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('SESSION_SECRET is missing or shorter than 32 characters.');
  }
  return secret;
}

export function getSessionTtlSeconds(): number {
  const raw = process.env.SESSION_TTL_SECONDS;
  const parsed = raw ? Number.parseInt(raw, 10) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TTL_SECONDS;
}

/**
 * Verifies a 6-digit PIN against the server-only PASSCODE_HASH env var
 * using scrypt and constant-time comparison.
 */
export async function verifyPasscode(pin: string): Promise<boolean> {
  if (!/^\d{6}$/.test(pin)) {
    return false;
  }

  const stored = process.env.PASSCODE_HASH;
  if (!stored) {
    throw new Error('PASSCODE_HASH is not configured on the server.');
  }

  const parts = stored.includes(':') ? stored.split(':') : stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    throw new Error('PASSCODE_HASH has an invalid format.');
  }

  const [, salt, expectedHex] = parts;
  const expectedBuf = Buffer.from(expectedHex, 'hex');

  const derivedBuf = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(
      pin,
      salt,
      expectedBuf.length,
      { N: 16384, r: 8, p: 1 },
      (err, key) => {
        if (err) reject(err);
        else resolve(key);
      }
    );
  });

  if (derivedBuf.length !== expectedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(derivedBuf, expectedBuf);
}

interface SessionPayload {
  exp: number;
  nonce: string;
}

export function createSessionToken(): string {
  const secret = getSessionSecret();
  const ttlMs = getSessionTtlSeconds() * 1000;
  const payload: SessionPayload = {
    exp: Date.now() + ttlMs,
    nonce: crypto.randomBytes(16).toString('hex'),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url');

  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;

  const payloadB64 = token.slice(0, dotIdx);
  const sigB64 = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigB64) return false;

  try {
    const secret = getSessionSecret();
    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(payloadB64)
      .digest('base64url');

    const sigBuf = Buffer.from(sigB64, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expectedBuf.length) return false;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

    const payload = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as SessionPayload;

    return typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isAuthenticatedRequest(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
  } catch {
    return false;
  }
}
