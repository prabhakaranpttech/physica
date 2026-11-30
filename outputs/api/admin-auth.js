const crypto = require('node:crypto');
const {COOKIE_NAME, SESSION_SECONDS, cookieOptions, issueSession, sameOrigin, verifySession} = require('../lib/admin-session');

function equalSecret(left, right) {
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = (req, res) => {
  if (!process.env.PHYSICA_ADMIN_USERNAME || !process.env.PHYSICA_ADMIN_PASSWORD || !process.env.PHYSICA_ADMIN_SESSION_SECRET) {
    return res.status(503).json({message: 'Admin login is not configured on the server.'});
  }
  if (req.method === 'GET') {
    const session = verifySession(req);
    return session ? res.status(200).json({authenticated: true, username: session.username}) : res.status(401).json({authenticated: false});
  }
  if (!sameOrigin(req)) return res.status(403).json({message: 'Request origin is not allowed.'});
  if (req.method === 'POST') {
    const username = String(req.body?.username || '');
    const password = String(req.body?.password || '');
    if (!equalSecret(username, process.env.PHYSICA_ADMIN_USERNAME) || !equalSecret(password, process.env.PHYSICA_ADMIN_PASSWORD)) {
      return res.status(401).json({message: 'Incorrect username or password.'});
    }
    res.setHeader('Set-Cookie', `${COOKIE_NAME}=${issueSession(username)}; ${cookieOptions(req)}`);
    return res.status(200).json({authenticated: true, username});
  }
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0${process.env.VERCEL === '1' ? '; Secure' : ''}`);
    return res.status(204).end();
  }
  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({message: 'Method not allowed.'});
};
