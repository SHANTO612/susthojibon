import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { NewsArticleRecord } from "@/lib/data/seed-news";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const contentType = searchParams.get("type");
    const q = searchParams.get("q")?.trim();
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 24)));

    const where: string[] = [];
    const params: unknown[] = [];

    if (category && category !== "all") {
      where.push("category = ?");
      params.push(category);
    }
    if (contentType && contentType !== "all") {
      where.push("content_type = ?");
      params.push(contentType);
    }
    if (q) {
      where.push("(title LIKE ? OR title_bn LIKE ? OR summary_en LIKE ? OR summary_bn LIKE ? OR source_name LIKE ?)");
      const like = `%${q}%`;
      params.push(like, like, like, like, like);
    }

    const whereClause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
    const articles = await db.all<NewsArticleRecord>(
      `SELECT * FROM news_articles ${whereClause} ORDER BY is_featured DESC, published_at DESC LIMIT ?`,
      [...params, limit]
    );

    const lastLog = await db.first<{
      run_at: string;
      trigger_type: string;
      articles_added: number;
      status: string;
    }>("SELECT run_at, trigger_type, articles_added, status FROM ingestion_logs ORDER BY run_at DESC LIMIT 1");

    return NextResponse.json({
      articles,
      lastSync: lastLog ?? null,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch news" },
      { status: 500 }
    );
  }
}
