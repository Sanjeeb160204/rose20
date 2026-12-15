interface AttemptRecord {
  failures: number[];
  lockedUntil: number;
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 6;
const LOCK_DURATION_MS = 5 * 60 * 1000; // 5 minutes

const store = new Map<string, AttemptRecord>();

export function getClientIdentifier(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return headers.get('x-real-ip')?.trim() || 'local-visitor';
}

export function checkRateLimit(clientId: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const record = store.get(clientId);
  if (!record) {
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (record.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((record.lockedUntil - now) / 1000),
    };
  }

  record.failures = record.failures.filter((ts) => now - ts < WINDOW_MS);
  if (record.failures.length === 0) {
    store.delete(clientId);
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedAttempt(clientId: string): {
  locked: boolean;
  remainingAttempts: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const record = store.get(clientId) ?? { failures: [], lockedUntil: 0 };
  record.failures = record.failures.filter((ts) => now - ts < WINDOW_MS);
  record.failures.push(now);

  if (record.failures.length >= MAX_FAILED_ATTEMPTS) {
    record.lockedUntil = now + LOCK_DURATION_MS;
    store.set(clientId, record);
    return {
      locked: true,
      remainingAttempts: 0,
      retryAfterSeconds: Math.ceil(LOCK_DURATION_MS / 1000),
    };
  }

  store.set(clientId, record);
  return {
    locked: false,
    remainingAttempts: MAX_FAILED_ATTEMPTS - record.failures.length,
    retryAfterSeconds: 0,
  };
}

export function clearFailedAttempts(clientId: string): void {
  store.delete(clientId);
}
