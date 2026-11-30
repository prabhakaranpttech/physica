const crypto = require('node:crypto');

const COOKIE_NAME = 'physica_admin';
const SESSION_SECONDS = 8 * 60 * 60;

function parseCookies(header = '') {
  return Object.fromEntries(header.split(';').map(part => {
    const index = part.indexOf('=');
    return index < 0 ? ['', ''] : [part.slice(0, index).trim(), part.slice(index + 1).trim()];
  }).filter(([name]) => name));
}

function sign(value) {
  return crypto.createHmac('sha256', process.env.PHYSICA_ADMIN_SESSION_SECRET).update(value).digest('base64url');
}

function issueSession(username) {
  const payload = Buffer.from(JSON.stringify({username, expires: Date.now() + SESSION_SECONDS * 1000})).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function verifySession(req) {
  const token = parseCookies(req.headers.cookie)[COOKIE_NAME];
  if (!token || !process.env.PHYSICA_ADMIN_SESSION_SECRET) return null;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return null;
  const expected = sign(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return session.expires > Date.now() ? session : null;
  } catch {
    return null;
  }
}

function cookieOptions(req) {
  const secure = process.env.VERCEL === '1' || req.headers['x-forwarded-proto'] === 'https';
  return `HttpOnly; SameSite=Lax; Path=/api; Max-Age=${SESSION_SECONDS}${secure ? '; Secure' : ''}`;
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
    return new URL(origin).host === requestHost;
  } catch {
    return false;
  }
}

module.exports = {COOKIE_NAME, SESSION_SECONDS, cookieOptions, issueSession, sameOrigin, verifySession};
