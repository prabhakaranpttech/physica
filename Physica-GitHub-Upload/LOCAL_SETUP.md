# Run Physica ’26 locally

1. Open a terminal in this project folder.
2. Run `node .\local-server.cjs`.
3. Open the site at <http://127.0.0.1:4173/>.
4. Copy `.env.example` to `.env.local`, set a private password and a long random session secret, then run the server.
5. Open the admin page at <http://127.0.0.1:4173/admin.html> and sign in.

The local server reads `.env.local` from this project folder. Keep that file private; it is excluded by `.gitignore`. The admin saves changes to `local-data/leaderboard.json` on this computer. The board starts empty, and local edits do not update the hosted website. Stop the server with Ctrl+C.
