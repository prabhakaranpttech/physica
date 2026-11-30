# Physica ’26 website

This folder is the Railway service root. It serves the website and its admin API. Supabase stores the shared leaderboard; local preview scores stay in the ignored `local-data/` folder.

## Deploy on Railway

1. Connect the GitHub repository that contains this folder.
2. In the Railway service settings, set **Root Directory** to `/Physica-GitHub-Upload` (the folder shown in the current GitHub layout).
3. Leave the build command empty and set the start command to `npm start`.
4. Add the environment variables listed in [`outputs/ADMIN_SETUP.md`](outputs/ADMIN_SETUP.md).
5. Deploy, then open the generated Railway domain and visit `/admin.html` to sign in.

Railway provides the listening port through `PORT`; the server binds to `0.0.0.0`. Do not commit `.env.local`, admin credentials, session secrets, Supabase service-role keys, or local score files.

## Run locally

1. Copy `.env.example` to `.env.local` and set a private admin password plus a long random session secret.
2. Run `npm start` (or `node .\local-server.cjs`).
3. Open <http://127.0.0.1:4173/>. The admin page is at <http://127.0.0.1:4173/admin.html>.

Without Supabase variables, local scores are saved to `local-data/leaderboard.json` on this computer. Hosted Railway deployments require the Supabase variables and use shared storage instead.
