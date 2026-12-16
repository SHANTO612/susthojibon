# Free-Tier Deployment Guide (Cloudflare + GitHub)

SusthoJibon is engineered to run **100% on free-tier hosting** without purchasing a paid domain or paid database.

## Free-Tier Service Limits to Know
- **Cloudflare Workers & Pages (Free Tier)**: 100,000 requests/day, unlimited static asset requests, free `*.workers.dev` / `*.pages.dev` public URL, free Cron Triggers.
- **Cloudflare D1 (Free Tier)**: 5 GB storage, 5 million row reads/day, 100,000 row writes/day.
- **AI API (Optional Free Tier)**:
  - Google Gemini Free Tier (`GEMINI_API_KEY` via Google AI Studio) or Groq Free Tier (`GROQ_API_KEY`). Both have free-tier RPM/daily quotas; if exceeded or unset, SusthoJibon automatically uses its built-in verified nutrition fallback without breaking the site.
- **GitHub**: Free public/private repository hosting.

## Step 1: Push Source Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit: SusthoJibon health & nutrition platform"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/susthojibon.git
git push -u origin main
```

## Step 2: Create & Migrate Cloudflare D1 Database
```bash
npx wrangler login
npx wrangler d1 create susthojibon-db
```
Copy the `database_id` printed by Wrangler into both:
- `wrangler.jsonc`
- `worker-cron/wrangler.jsonc`

Apply schema migrations remotely:
```bash
npx wrangler d1 migrations apply susthojibon-db --remote
```

## Step 3: Configure Secrets (Server-Side Only)
```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put CRON_SECRET
```
*(Or set `GROQ_API_KEY` instead of/alongside `GEMINI_API_KEY`.)*

## Step 4: Deploy Web App to Cloudflare
```bash
npm run cf:build
npm run cf:deploy
```

## Step 5: Deploy 6:00 AM Asia/Dhaka Daily News Cron Worker
```bash
cd worker-cron
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```
This schedules `0 0 * * *` UTC (**06:00 AM Asia/Dhaka**) daily automatic ingestion into `susthojibon-db`.
