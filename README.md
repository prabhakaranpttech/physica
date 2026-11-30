# Physica ’26 website

This folder is prepared for uploading the project to GitHub. The local password file and local score data are intentionally excluded.

## Deploy

For the shared admin leaderboard, deploy with Vercel and set the Vercel project root directory to `outputs`. Follow `outputs/ADMIN_SETUP.md` to configure the database and server environment variables. GitHub Pages alone cannot run the admin API functions.

## Run locally

Copy `.env.example` to `.env.local`, set a private admin password and a long random session secret, then run `node .\local-server.cjs`. Open `http://127.0.0.1:4173/`.
