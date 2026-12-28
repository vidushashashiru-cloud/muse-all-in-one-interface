import { checkPin, sessionToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const pin = body && typeof body.pin === 'string' ? body.pin.trim() : '';
  if (!checkPin(pin)) {
    return res.status(401).json({ ok: false, error: 'Wrong PIN' });
  }
  return res.status(200).json({ ok: true, token: sessionToken() });
}
