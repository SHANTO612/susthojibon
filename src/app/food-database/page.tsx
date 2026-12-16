import React from "react";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { FoodItem } from "@/lib/data/foods";
import { FoodDatabaseClient } from "@/components/FoodDatabaseClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Food Nutrition Database | বাংলাদেশি খাদ্য পুষ্টিমান ডাটাবেস",
};

export default async function FoodDatabasePage() {
  const db = await getDb();
  await ensureSeeded(db);
  const foods = await db.all<FoodItem>(
    "SELECT * FROM foods ORDER BY heart_healthy_score DESC, estimated_cost_bdt ASC"
  );
  return <FoodDatabaseClient initialFoods={foods} />;
}
