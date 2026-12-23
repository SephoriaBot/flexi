# Flexi

## Setup
1. Put this folder in a new GitHub repo.
2. Create a Clerk app and copy the publishable and secret keys.
3. Create a Turso database, run `schema.sql` in it, and copy the URL and a token.
4. Import the repo into Vercel (Vite preset) and add the four variables in `.env.example`.
5. Deploy.

Local run: `npm install`, `vercel env pull`, then `npm run dev` (needs the Vercel CLI).
