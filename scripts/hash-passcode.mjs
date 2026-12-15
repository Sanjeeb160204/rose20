#!/usr/bin/env node
/**
 * Passcode Hash & Session Secret Generator
 * Usage:
 *   node scripts/hash-passcode.mjs 171207
 */
import crypto from 'node:crypto';

const pin = process.argv[2];

if (!pin || !/^\d{6}$/.test(pin)) {
  console.error('Usage: node scripts/hash-passcode.mjs <6-digit-pin>');
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString('hex');
// scrypt with N=16384, r=8, p=1, keylen=64
const derivedKey = crypto.scryptSync(pin, salt, 64, {
  N: 16384,
  r: 8,
  p: 1,
}).toString('hex');

const passcodeHash = `scrypt:${salt}:${derivedKey}`;
const sessionSecret = crypto.randomBytes(32).toString('hex');

console.log('\nAdd these to your .env.local (never commit .env.local):\n');
console.log(`PASSCODE_HASH=${passcodeHash}`);
console.log(`SESSION_SECRET=${sessionSecret}`);
console.log('SESSION_TTL_SECONDS=86400\n');
