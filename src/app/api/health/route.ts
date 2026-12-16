import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const [newsCount, foodCount, lastLog] = await Promise.all([
      db.first<{ count: number }>("SELECT COUNT(*) as count FROM news_articles"),
      db.first<{ count: number }>("SELECT COUNT(*) as count FROM foods"),
      db.first<{ run_at: string; status: string; articles_added: number }>(
        "SELECT run_at, status, articles_added FROM ingestion_logs ORDER BY run_at DESC LIMIT 1"
      ),
    ]);

    return NextResponse.json({
      status: "ok",
      service: "SusthoJibon",
      timezone: "Asia/Dhaka",
      counts: {
        newsArticles: newsCount?.count ?? 0,
        foods: foodCount?.count ?? 0,
      },
      lastIngestion: lastLog ?? null,
    });
  } catch (err) {
    return NextResponse.json(
      { status: "error", message: err instanceof Error ? err.message : "Database error" },
      { status: 500 }
    );
  }
}
