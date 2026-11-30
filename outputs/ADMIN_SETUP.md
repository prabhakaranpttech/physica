# Physica '26 leaderboard admin setup

The admin page uses one username/password login. The credentials are checked by Vercel server functions and kept out of browser code. The shared leaderboard is stored in Supabase. The project is ready to connect, but it will not accept sign-ins or publish shared scores until the setup below is complete.

## 1. Create the leaderboard database

1. Create a Supabase project.
2. Open its SQL Editor and run [`supabase/leaderboard.sql`](supabase/leaderboard.sql).
3. Copy the project URL and **publishable** key from Project Settings → API into [`supabase-config.js`](supabase-config.js). The publishable key is for public read access only.

## 2. Configure the single admin login on Vercel

In the Vercel project settings, add these environment variables:

| Variable | Value |
| --- | --- |
| `PHYSICA_ADMIN_USERNAME` | `physica` |
| `PHYSICA_ADMIN_PASSWORD` | A strong admin password |
| `PHYSICA_ADMIN_SESSION_SECRET` | A random secret string used to sign login sessions |
| `SUPABASE_URL` | The Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | The server-only service-role key from Supabase |

Keep the password, session secret, and service-role key in Vercel environment variables only. Never put them in `supabase-config.js`, HTML, or browser JavaScript. The service-role key bypasses database row security and must stay server-side. The SQL rules allow public reads while limiting writes to the server function.

## 3. Deploy

Deploy the contents of `outputs/` as the Vercel project root so Vercel detects the functions in `api/`. The public scoreboard reads the shared scores and refreshes every 30 seconds. Before the database contains entries, a connected site shows an awaiting-results state.

Sign in at `admin.html`. The session cookie is HttpOnly and expires after eight hours. For local development, use `vercel dev` so the `/api` functions are available.

Supabase references: [API keys](https://supabase.com/docs/guides/api/api-keys) and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
