# Railway admin and leaderboard setup

The admin login is checked by the Node server. Score updates are written to Supabase through the server; the service-role key is never sent to the browser.

## 1. Set up Supabase

1. Create a Supabase project.
2. In its SQL Editor, run [`supabase/leaderboard.sql`](supabase/leaderboard.sql).
3. Copy the project URL and service-role key from the Supabase project settings. The service-role key must remain private.

## 2. Configure Railway

In the Railway service’s **Variables** settings, add:

| Variable | Value |
| --- | --- |
| `PHYSICA_ADMIN_USERNAME` | `physica` |
| `PHYSICA_ADMIN_PASSWORD` | A private admin password |
| `PHYSICA_ADMIN_SESSION_SECRET` | A long random secret used to sign login sessions |
| `SUPABASE_URL` | The Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | The server-only service-role key |

Keep these values in Railway Variables only. Do not add them to HTML, browser JavaScript, or GitHub.

## 3. Deploy

In Railway service settings, set the root directory to `/Physica-GitHub-Upload` when the repository has the layout shown in the project README. Leave the build command empty and use `npm start` as the start command. Railway injects `PORT`; the server listens on that port and on `0.0.0.0`.

Open `/admin.html` on the Railway domain to sign in. The admin session cookie is HTTP-only and expires after eight hours. Public score reads and admin updates use the same Supabase leaderboard, and the public board refreshes every 30 seconds. If required variables are missing, the API responds with a setup message instead of falling back to local score files.

For local development, leave Supabase variables unset to use the private local JSON scoreboard, or set both Supabase variables to exercise shared storage locally.
