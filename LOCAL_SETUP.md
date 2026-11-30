# Run Physica ’26 locally

1. Copy `.env.example` to `.env.local` and set a private admin password and a long random session secret. Leave the Supabase values blank to use local score storage.
2. In a terminal in this folder, run `npm start` (or `node .\local-server.cjs`).
3. Open <http://127.0.0.1:4173/>. The admin page is at <http://127.0.0.1:4173/admin.html>.

The local server reads `.env.local`, which is excluded by `.gitignore`. Local scores are stored in `local-data/leaderboard.json` and do not change the hosted leaderboard. To use the shared Supabase table while developing, set both Supabase values in `.env.local`. Stop the server with Ctrl+C.
