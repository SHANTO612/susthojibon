# Free-Tier Deployment Guide (vinext + Cloudflare Workers + D1 + GitHub)

SusthoJibon is built on **vinext** (`@vinext/cloudflare` + `@cloudflare/vite-plugin` + `cf`) to run **100% on Cloudflare's Free Tier** without purchasing a domain or paid database.

## Free-Tier Service Limits
- **Cloudflare Workers (Free Tier)**: 100,000 requests/day, unlimited static asset requests, free `*.workers.dev` URL, free Cron Triggers. Bundle size is ~425 KiB gzipped (well within the 3 MiB Free Tier Worker limit).
- **Cloudflare D1 (Free Tier)**: 5 GB storage, 5M row reads/day, 100k row writes/day.
- **Optional AI API (Free Tier)**: Google Gemini Free Tier (`GEMINI_API_KEY`) or Groq Free Tier (`GROQ_API_KEY`). If unset or quota-limited, SusthoJibon automatically uses its built-in evidence-based fallback engine.

## Step 1: Open the Project Directory & Authenticate with Cloudflare
First change into the project directory (do **not** run from `C:\Windows\system32`):
```powershell
cd "e:\shustho jibon"
npx cf auth login
```
Or for headless/CI environments, export a valid Cloudflare API Token (`User API Token` or `Account API Token` with Workers Scripts Write, D1 Write, and Account Settings Read permissions):
```bash
export CLOUDFLARE_API_TOKEN="<your-valid-token>"
export CLOUDFLARE_ACCOUNT_ID="e9242bc06808a43b24b984df45e639df"
```

## Step 2: Create & Migrate Cloudflare D1 Database
```powershell
npx cf d1 create --name susthojibon-db
# Copy the returned "uuid" (D1 database ID), then apply migrations (remote is default in cf):
npx cf d1 migrations apply <YOUR_D1_DATABASE_ID>
```
*(SusthoJibon also includes an idempotent schema & seed check on startup so initial tables and verified baseline records initialize automatically if empty.)*

## Step 3: Optional Server-Side Secrets
You can add a free-tier AI key or cron secret either in the Cloudflare Dashboard (**Workers & Pages → susthojibon → Settings → Variables and Secrets**) or interactively via `cf` CLI (note `--type secret_text` and the secret variable name as the positional argument):
```powershell
npx cf workers secrets update GEMINI_API_KEY --worker susthojibon --type secret_text
npx cf workers secrets update CRON_SECRET --worker susthojibon --type secret_text
```
Or deploy with a gitignored `.env` / `.secrets.json` file:
```powershell
npx cf deploy --prebuilt --secrets-file .env
```

## Step 4: Deploy Main App (vinext) & 6:00 AM Asia/Dhaka Cron Worker
```bash
npm run deploy:vinext
cd worker-cron
npx wrangler deploy
```

## Step 5: Push to GitHub
```bash
git remote add origin https://github.com/<YOUR_USERNAME>/susthojibon.git
git push -u origin main
```
