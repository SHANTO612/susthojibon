import React from "react";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { NewsArticleRecord } from "@/lib/data/seed-news";
import { NewsPortalClient } from "@/components/NewsPortalClient";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Latest Global Health News | সর্বশেষ স্বাস্থ্য সংবাদ",
};

export default async function NewsPage() {
  const db = await getDb();
  await ensureSeeded(db);

  const [articles, lastSync] = await Promise.all([
    db.all<NewsArticleRecord>(
      "SELECT * FROM news_articles ORDER BY is_featured DESC, published_at DESC LIMIT 36"
    ),
    db.first<{ run_at: string; articles_added: number; status: string }>(
      "SELECT run_at, articles_added, status FROM ingestion_logs ORDER BY run_at DESC LIMIT 1"
    ),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <PageHeader
        titleBn="দৈনিক বৈশ্বিক স্বাস্থ্য সংবাদ"
        titleEn="Daily Global Health News Aggregator"
        subtitleBn="WHO, CDC, NIH, NHS, Harvard Health ও PubMed থেকে প্রতিদিন সকাল ৬:০০ টায় (Asia/Dhaka) সংগৃহীত ও বাংলায় সারসংক্ষেপিত।"
        subtitleEn="Automatically aggregated every morning at 6:00 AM Asia/Dhaka from WHO, CDC, NIH, NHS, Harvard Health & PubMed. Research findings are clearly separated from clinical recommendations."
      />
      <NewsPortalClient initialArticles={articles} initialLastSync={lastSync} />
    </div>
  );
}
