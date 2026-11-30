const {sameOrigin, verifySession} = require('../lib/admin-session');

function databaseConfig() {
  return {
    url: String(process.env.SUPABASE_URL || '').replace(/\/$/, ''),
    key: process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  };
}

async function readScores(res) {
  const {url, key} = databaseConfig();
  if (!url || !key) return res.status(503).json({message: 'Shared leaderboard database is not configured.'});
  const params = new URLSearchParams({select: 'college,points', order: 'points.desc,college.asc'});
  const result = await fetch(`${url}/rest/v1/leaderboard_scores?${params}`, {headers: {apikey: key, Authorization: `Bearer ${key}`}});
  if (!result.ok) return res.status(502).json({message: 'Could not load the shared leaderboard.'});
  return res.status(200).json({rows: await result.json()});
}

async function saveScores(req, res) {
  if (!sameOrigin(req)) return res.status(403).json({message: 'Request origin is not allowed.'});
  if (!verifySession(req)) return res.status(401).json({message: 'Sign in to update the leaderboard.'});
  const {url, key} = databaseConfig();
  if (!url || !key) return res.status(503).json({message: 'Shared leaderboard database is not configured.'});
  const rows = req.body?.rows;
  if (!Array.isArray(rows) || rows.length > 100) return res.status(400).json({message: 'Provide up to 100 college scores.'});
  const cleanRows = rows.map(row => ({college: String(row.college || '').trim(), points: Number(row.points)}));
  if (cleanRows.some(row => !row.college || row.college.length > 100 || !Number.isSafeInteger(row.points) || row.points < 0 || row.points > 10000000)) {
    return res.status(400).json({message: 'Each row needs a college name and a whole point total from 0 to 10,000,000.'});
  }
  const uniqueNames = new Set(cleanRows.map(row => row.college.toLocaleLowerCase('en')));
  if (uniqueNames.size !== cleanRows.length) return res.status(400).json({message: 'College names must be unique.'});
  const result = await fetch(`${url}/rest/v1/rpc/replace_leaderboard_scores`, {
    method: 'POST',
    headers: {apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({p_rows: cleanRows})
  });
  if (!result.ok) return res.status(502).json({message: 'The database could not save these scores. Check the database setup.'});
  return res.status(200).json({saved: true});
}

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') return await readScores(res);
    if (req.method === 'POST') return await saveScores(req, res);
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({message: 'Method not allowed.'});
  } catch {
    return res.status(500).json({message: 'The leaderboard service encountered an error.'});
  }
};
