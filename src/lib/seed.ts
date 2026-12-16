import { getDb, type UnifiedDb } from "./db";
import { BANGLADESHI_FOODS } from "./data/foods";
import { VERIFIED_SEED_NEWS } from "./data/seed-news";

let seededInMemory = false;

export async function ensureSeeded(providedDb?: UnifiedDb): Promise<void> {
  if (seededInMemory && !providedDb) return;

  const db = providedDb ?? (await getDb());

  const foodCountRow = await db.first<{ count: number }>("SELECT COUNT(*) as count FROM foods");
  if (!foodCountRow || foodCountRow.count === 0) {
    for (const f of BANGLADESHI_FOODS) {
      await db.run(
        `INSERT OR IGNORE INTO foods (
          id, name_bn, name_en, category, serving_size_g, serving_label_bn, serving_label_en,
          calories, protein_g, carbs_g, fat_g, fiber_g, sodium_mg, potassium_mg,
          estimated_cost_bdt, heart_healthy_score, bp_friendly, cholesterol_friendly,
          diabetes_friendly, seasonality, source_note, alternatives_bn, alternatives_en
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          f.id,
          f.name_bn,
          f.name_en,
          f.category,
          f.serving_size_g,
          f.serving_label_bn,
          f.serving_label_en,
          f.calories,
          f.protein_g,
          f.carbs_g,
          f.fat_g,
          f.fiber_g,
          f.sodium_mg,
          f.potassium_mg,
          f.estimated_cost_bdt,
          f.heart_healthy_score,
          f.bp_friendly,
          f.cholesterol_friendly,
          f.diabetes_friendly,
          f.seasonality,
          f.source_note,
          f.alternatives_bn,
          f.alternatives_en,
        ]
      );
    }
  }

  const newsCountRow = await db.first<{ count: number }>(
    "SELECT COUNT(*) as count FROM news_articles"
  );
  if (!newsCountRow || newsCountRow.count === 0) {
    for (const n of VERIFIED_SEED_NEWS) {
      await db.run(
        `INSERT OR IGNORE INTO news_articles (
          id, title, title_bn, summary_en, summary_bn, source_name, source_url,
          category, content_type, is_ai_summary, is_featured, published_at, fetched_at, dedup_hash
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          n.id,
          n.title,
          n.title_bn,
          n.summary_en,
          n.summary_bn,
          n.source_name,
          n.source_url,
          n.category,
          n.content_type,
          n.is_ai_summary,
          n.is_featured,
          n.published_at,
          n.fetched_at,
          n.dedup_hash,
        ]
      );
    }

    await db.run(
      `INSERT OR IGNORE INTO ingestion_logs (
        id, run_at, trigger_type, sources_checked, articles_added, articles_skipped, status, details
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "seed-initial-log",
        new Date().toISOString(),
        "seed",
        VERIFIED_SEED_NEWS.length,
        VERIFIED_SEED_NEWS.length,
        0,
        "ok",
        "Initialized verified baseline health articles from WHO, CDC, NIH, NHS, FAO, and Harvard Health.",
      ]
    );
  }

  seededInMemory = true;
}
