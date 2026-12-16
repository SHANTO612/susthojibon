# SusthoJibon (সুস্থ জীবন)

**Tagline:** *"Healthy Living, Within Your Budget."* / *"আপনার সাধ্যের মধ্যেই সুস্থ জীবন"*

SusthoJibon is an evidence-based, bilingual (**Bengali default + English**) health news, affordable Bangladeshi diet planning, cardiovascular education, and AI nutrition assistant platform designed for middle-class families, students, and young professionals in Bangladesh.

## Key Features
1. **Daily Global Health News Aggregator (`/news`)**:
   - Scheduled daily sync at **6:00 AM Asia/Dhaka (`0 0 * * *` UTC)** via Cloudflare Workers Cron Trigger (`worker-cron/`) and `/api/cron/daily-news`.
   - Fetches from legitimate public RSS feeds and PubMed NCBI E-utilities (WHO, NIH, CDC, Harvard Health, Medical News Today, PubMed).
   - Auto-categorizes, deduplicates (`source_url` + `dedup_hash`), distinguishes **Research Findings** vs **Medical Recommendations**, displays original source links, and generates Bengali summaries (AI-enhanced with deterministic fallback).
2. **Bangladesh Daily Affordable Diet Planner (`/diet-planner`)**:
   - Budget presets: **৳100, ৳150, ৳200, ৳250, ৳300** per day.
   - Prioritizes everyday Bangladeshi staples (controlled parboiled rice, whole wheat roti, masoor/moong dal, rui/tilapia/small fish, eggs, chicken, okra, bottle gourd, spinach, red amaranth, guava, papaya, banana, roasted peanuts).
   - 5 meals/day with calories, protein, carbs, fat, fiber, sodium, estimated BDT cost, affordable alternatives, seasonal tips, and optional personal profile (BMI & TDEE).
3. **Heart Health, BP & Cholesterol Guides (`/heart-health`, `/blood-pressure-guide`, `/cholesterol-guide`)**:
   - DASH & Mediterranean dietary guidance adapted to Bangladeshi kitchens.
   - Includes: Foods to Eat More Often, Foods to Limit, Affordable BD Alternatives, Interactive Daily Lifestyle Checklist (persisted in SQLite/D1), Weekly Heart-Healthy Meal Plan, and prominent **Medical Disclaimer & 999 Emergency Warning**.
4. **Food Nutrition Database (`/food-database`)**:
   - Searchable, filterable Bangladeshi food composition & estimated retail cost directory.
5. **AI Health & Nutrition Assistant (`/assistant`)**:
   - Bilingual Bengali & English chat backed by configurable free-tier AI (`GEMINI_API_KEY` or `GROQ_API_KEY`, server-side only) plus an evidence-based fallback engine when offline/unconfigured.

## Local Development

```bash
npm install
npm run db:seed:local
npm run dev
```

Visit `http://localhost:3000`.

### Scripts
- `npm run dev:vinext` — Start Vite + Cloudflare `workerd` dev server (`http://localhost:3001`)
- `npm run build:vinext` — Build production Cloudflare Workers bundle (`vite build`)
- `npm run start:vinext` — Preview built Worker locally in `workerd`
- `npm run deploy:vinext` — Deploy to Cloudflare Workers (`vinext-cloudflare deploy`)
- `npm run dev` — Start standard local Next.js dev server (`http://localhost:3000`)
- `npm run typecheck` — TypeScript check (with `.cloudflare/types`)
- `npm test` — Run unit & integration tests
- `npm run news:ingest` — Run live RSS/PubMed health news ingestion locally
