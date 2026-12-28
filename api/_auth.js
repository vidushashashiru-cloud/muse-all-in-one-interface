import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

// The access PIN itself is never stored anywhere. Only its SHA-256 hash
// lives in the VIKKA_PIN_HASH environment variable on Vercel.
export function pinHash() {
  return (process.env.VIKKA_PIN_HASH || '').trim().toLowerCase();
}

export function checkPin(pin) {
  const expected = pinHash();
  if (!expected || typeof pin !== 'string') return false;
  const actual = createHash('sha256').update(pin).digest('hex');
  const a = Buffer.from(actual);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Short-lived session token handed to the browser after a correct PIN,
// so the PIN itself is never sent again with uploads.
export function sessionToken() {
  return createHmac('sha256', pinHash()).update('vikka-ai-session-v1').digest('hex');
}

export function checkToken(token) {
  if (!pinHash() || typeof token !== 'string') return false;
  const a = Buffer.from(token);
  const b = Buffer.from(sessionToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
