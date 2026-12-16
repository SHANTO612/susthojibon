import React from "react";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { NewsArticleRecord } from "@/lib/data/seed-news";
import type { FoodItem } from "@/lib/data/foods";
import { generateBangladeshiDietPlan } from "@/lib/diet-engine";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await getDb();
  await ensureSeeded(db);

  const [articles, foods] = await Promise.all([
    db.all<NewsArticleRecord>(
      "SELECT * FROM news_articles ORDER BY is_featured DESC, published_at DESC LIMIT 6"
    ),
    db.all<FoodItem>("SELECT * FROM foods"),
  ]);

  const initialDietPlan = generateBangladeshiDietPlan(150, "balanced", undefined, foods);

  return <HomeClient articles={articles} initialDietPlan={initialDietPlan} />;
}
