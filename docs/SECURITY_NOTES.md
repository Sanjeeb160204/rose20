# Security Notes

## Passcode Gateway
- The 6-digit passcode (`171207` by default) is **never** stored in plaintext in frontend JavaScript or committed to Git.
- `scripts/hash-passcode.mjs` derives a 64-byte `scrypt` hash (`N=16384, r=8, p=1`) with a 16-byte random salt.
- `POST /api/auth/verify` verifies the PIN using `crypto.scrypt` and `crypto.timingSafeEqual`.
- Failed attempts are rate-limited per client IP (`6` failed attempts within 15 minutes triggers a 5-minute cooldown).

## Session Cookies
- Successful verification issues an HMAC-SHA256 signed token stored in an `HttpOnly`, `SameSite=Lax` cookie (`Secure` in production) with configurable expiration (`SESSION_TTL_SECONDS`).

## Private Media Protection
- Personal videos and photographs are never placed in `public/`.
- `GET /api/media/signed-url?key=...` checks the `HttpOnly` session cookie first (`401` if unauthenticated), validates the key against path traversal, and requests a short-lived (`120s`) signed URL from Supabase using the server-only `SUPABASE_SERVICE_ROLE_KEY`.
