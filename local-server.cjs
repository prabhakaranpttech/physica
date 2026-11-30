const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {COOKIE_NAME, cookieOptions, issueSession, sameOrigin, verifySession} = require('./outputs/lib/admin-session');

const HOST = '0.0.0.0';
const PORT = Number(process.env.PORT || 4173);
const SITE_ROOT = path.resolve(__dirname, 'outputs');
const DATA_DIR = path.resolve(__dirname, 'local-data');
const SCORES_FILE = path.join(DATA_DIR, 'leaderboard.json');
const TYPES = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp'};

function loadLocalEnv() {
  try {
    const contents = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf8');
    for (const line of contents.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, '$2');
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
loadLocalEnv();

function adminConfigured() {
  return Boolean(process.env.PHYSICA_ADMIN_USERNAME && process.env.PHYSICA_ADMIN_PASSWORD && process.env.PHYSICA_ADMIN_SESSION_SECRET);
}
function equalSecret(left, right) {
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, {'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'});
  if (body === null) return res.end();
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
}

async function readBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 100_000) throw new Error('Request is too large.');
  }
  return JSON.parse(body || '{}');
}

function databaseConfig() {
  return {
    url: String(process.env.SUPABASE_URL || '').replace(/\/$/, ''),
    key: process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  };
}

function isHostedRuntime() {
  return process.env.NODE_ENV === 'production' || Boolean(process.env.RAILWAY_PROJECT_ID || process.env.RAILWAY_SERVICE_ID);
}

function shouldUseSharedDatabase() {
  const {url, key} = databaseConfig();
  return isHostedRuntime() || Boolean(url || key);
}

function missingDatabaseConfig() {
  const {url, key} = databaseConfig();
  const location = isHostedRuntime() ? 'Railway Variables' : '.env.local';
  if (!url && !key) return `Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in ${location}.`;
  if (!url) return `Set SUPABASE_URL in ${location}.`;
  if (!key) return `Set SUPABASE_SERVICE_ROLE_KEY in ${location}.`;
  return '';
}

async function getLocalScores() {
  try {
    const rows = JSON.parse(await fs.promises.readFile(SCORES_FILE, 'utf8'));
    return {rows, source: 'local'};
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return {rows: [], source: 'empty'};
  }
}

async function getSharedScores() {
  const {url, key} = databaseConfig();
  const params = new URLSearchParams({select: 'college,points', order: 'points.desc,college.asc'});
  const result = await fetch(`${url}/rest/v1/leaderboard_scores?${params}`, {
    headers: {apikey: key, Authorization: `Bearer ${key}`}
  });
  if (!result.ok) throw new Error(`Supabase returned ${result.status} while loading scores.`);
  return {rows: await result.json(), source: 'shared'};
}

async function saveLocalScores(rows) {
  await fs.promises.mkdir(DATA_DIR, {recursive: true});
  const tempFile = `${SCORES_FILE}.${process.pid}.tmp`;
  await fs.promises.writeFile(tempFile, JSON.stringify(rows, null, 2), 'utf8');
  await fs.promises.rename(tempFile, SCORES_FILE);
}

async function saveSharedScores(rows) {
  const {url, key} = databaseConfig();
  const result = await fetch(`${url}/rest/v1/rpc/replace_leaderboard_scores`, {
    method: 'POST',
    headers: {apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({p_rows: rows})
  });
  if (!result.ok) throw new Error(`Supabase returned ${result.status} while saving scores.`);
}

async function saveScores(req, res) {
  if (!sameOrigin(req)) return send(res, 403, {message: 'Request origin is not allowed.'});
  if (!verifySession(req)) return send(res, 401, {message: 'Sign in to update the leaderboard.'});
  let payload;
  try { payload = await readBody(req); }
  catch (error) { return send(res, 400, {message: error.message || 'Invalid JSON.'}); }
  const rows = payload.rows;
  if (!Array.isArray(rows) || rows.length > 100) return send(res, 400, {message: 'Provide up to 100 college scores.'});
  const cleanRows = rows.map(row => ({college: String(row?.college || '').trim(), points: Number(row?.points)}));
  if (cleanRows.some(row => !row.college || row.college.length > 100 || !Number.isSafeInteger(row.points) || row.points < 0 || row.points > 10000000)) {
    return send(res, 400, {message: 'Each row needs a college name and a whole point total from 0 to 10,000,000.'});
  }
  if (new Set(cleanRows.map(row => row.college.toLocaleLowerCase('en'))).size !== cleanRows.length) {
    return send(res, 400, {message: 'College names must be unique.'});
  }
  if (shouldUseSharedDatabase()) {
    const configMessage = missingDatabaseConfig();
    if (configMessage) return send(res, 503, {message: `Shared leaderboard database is not configured. ${configMessage}`});
    try {
      await saveSharedScores(cleanRows);
      return send(res, 200, {saved: true, source: 'shared'});
    } catch {
      return send(res, 502, {message: 'The shared database could not save these scores. Check the Supabase setup.'});
    }
  }
  await saveLocalScores(cleanRows);
  return send(res, 200, {saved: true, source: 'local'});
}

async function serveStatic(urlPath, res) {
  let decoded;
  try { decoded = decodeURIComponent(urlPath); }
  catch { return send(res, 400, {message: 'Invalid path.'}); }
  const relative = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  const file = path.resolve(SITE_ROOT, relative);
  if (file !== SITE_ROOT && !file.startsWith(SITE_ROOT + path.sep)) return send(res, 403, {message: 'Forbidden.'});
  try {
    const stat = await fs.promises.stat(file);
    if (!stat.isFile()) return send(res, 404, {message: 'Not found.'});
    const contents = await fs.promises.readFile(file);
    return send(res, 200, contents, TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (error) {
    return send(res, error.code === 'ENOENT' ? 404 : 500, {message: error.code === 'ENOENT' ? 'Not found.' : 'Could not read file.'});
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (url.pathname === '/api/admin-auth') {
      if (!adminConfigured()) {
        const hint = isHostedRuntime()
          ? 'Add PHYSICA_ADMIN_USERNAME, PHYSICA_ADMIN_PASSWORD, and PHYSICA_ADMIN_SESSION_SECRET to Railway Variables.'
          : 'Add the admin credentials to .env.local.';
        return send(res, 503, {message: `Admin login is not configured. ${hint}`});
      }
      if (req.method === 'GET') {
        const session = verifySession(req);
        return session ? send(res, 200, {authenticated: true, username: session.username}) : send(res, 401, {authenticated: false});
      }
      if (!sameOrigin(req)) return send(res, 403, {message: 'Request origin is not allowed.'});
      if (req.method === 'POST') {
        let payload;
        try { payload = await readBody(req); }
        catch (error) { return send(res, 400, {message: error.message || 'Invalid JSON.'}); }
        const username = String(payload.username || '');
        const password = String(payload.password || '');
        if (!equalSecret(username, process.env.PHYSICA_ADMIN_USERNAME) || !equalSecret(password, process.env.PHYSICA_ADMIN_PASSWORD)) return send(res, 401, {message: 'Incorrect username or password.'});
        res.setHeader('Set-Cookie', `${COOKIE_NAME}=${issueSession(username)}; ${cookieOptions(req)}`);
        return send(res, 200, {authenticated: true, username});
      }
      if (req.method === 'DELETE') {
        res.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0`);
        return send(res, 204, null);
      }
      res.setHeader('Allow', 'GET, POST, DELETE');
      return send(res, 405, {message: 'Method not allowed.'});
    }
    if (url.pathname === '/api/leaderboard') {
      if (req.method === 'GET') {
        if (shouldUseSharedDatabase()) {
          const configMessage = missingDatabaseConfig();
          if (configMessage) return send(res, 503, {message: `Shared leaderboard database is not configured. ${configMessage}`});
          try { return send(res, 200, await getSharedScores()); }
          catch { return send(res, 502, {message: 'Could not load the shared leaderboard. Check the Supabase setup.'}); }
        }
        return send(res, 200, await getLocalScores());
      }
      if (req.method === 'POST') return await saveScores(req, res);
      res.setHeader('Allow', 'GET, POST');
      return send(res, 405, {message: 'Method not allowed.'});
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      return send(res, 405, {message: 'Method not allowed.'});
    }
    return await serveStatic(url.pathname, res);
  } catch {
    return send(res, 500, {message: 'The local server encountered an error.'});
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Physica site listening on ${HOST}:${PORT}`);
  console.log(`Admin login: ${adminConfigured() ? 'configured' : 'not configured'}`);
  console.log(`Leaderboard storage: ${shouldUseSharedDatabase() ? 'Supabase' : 'local JSON'}`);
});
