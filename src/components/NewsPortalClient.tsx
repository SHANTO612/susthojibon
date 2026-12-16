"use client";

import React, { useState } from "react";
import {
  Search,
  RefreshCw,
  ExternalLink,
  Sparkles,
  BookOpen,
  FlaskConical,
  Stethoscope,
  Globe2,
  Clock,
} from "lucide-react";
import { useApp } from "./AppProvider";
import type { NewsArticleRecord } from "@/lib/data/seed-news";

const CATEGORIES: Array<{ key: string; bn: string; en: string }> = [
  { key: "all", bn: "সব বিষয়", en: "All Topics" },
  { key: "nutrition", bn: "পুষ্টি ও খাদ্য", en: "Nutrition & Diet" },
  { key: "heart_health", bn: "হৃদ্‌যন্ত্র", en: "Heart Health" },
  { key: "blood_pressure", bn: "উচ্চ রক্তচাপ", en: "Blood Pressure" },
  { key: "cholesterol", bn: "কোলেস্টেরল", en: "Cholesterol" },
  { key: "diabetes", bn: "ডায়াবেটিস", en: "Diabetes" },
  { key: "exercise", bn: "ব্যায়াম", en: "Exercise" },
  { key: "food_safety", bn: "নিরাপদ খাদ্য", en: "Food Safety" },
  { key: "research", bn: "গবেষণা", en: "Medical Research" },
];

export function NewsPortalClient({
  initialArticles,
  initialLastSync,
}: {
  initialArticles: NewsArticleRecord[];
  initialLastSync?: { run_at: string; articles_added: number; status: string } | null;
}) {
  const { locale, t } = useApp();
  const [articles, setArticles] = useState<NewsArticleRecord[]>(initialArticles);
  const [category, setCategory] = useState("all");
  const [contentType, setContentType] = useState("all");
  const [query, setQuery] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState(initialLastSync);

  const filtered = articles.filter((a) => {
    if (category !== "all" && a.category !== category) return false;
    if (contentType !== "all" && a.content_type !== contentType) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      const hit =
        a.title.toLowerCase().includes(q) ||
        a.title_bn.toLowerCase().includes(q) ||
        a.summary_en.toLowerCase().includes(q) ||
        a.summary_bn.toLowerCase().includes(q) ||
        a.source_name.toLowerCase().includes(q);
      if (!hit) return false;
    }
    return true;
  });

  const featured = filtered.filter((a) => a.is_featured === 1).slice(0, 2);
  const regular = filtered.filter((a) => !featured.some((f) => f.id === a.id));

  const handleSync = async () => {
    setSyncing(true);
    setSyncMsg(null);
    try {
      const res = await fetch("/api/news/ingest", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        summary?: { sourcesChecked: number; articlesAdded: number; articlesSkipped: number };
      };
      const listRes = await fetch("/api/news?limit=30");
      const listData = (await listRes.json()) as {
        articles: NewsArticleRecord[];
        lastSync?: { run_at: string; articles_added: number; status: string } | null;
      };
      if (Array.isArray(listData.articles)) {
        setArticles(listData.articles);
      }
      if (listData.lastSync) setLastSync(listData.lastSync);

      if (data.ok && data.summary) {
        setSyncMsg(
          locale === "bn"
            ? `${data.summary.sourcesChecked}টি উৎস যাচাই হয়েছে — নতুন ${data.summary.articlesAdded}টি যুক্ত, ${data.summary.articlesSkipped}টি পুরনো এড়ানো হয়েছে।`
            : `Checked ${data.summary.sourcesChecked} sources — ${data.summary.articlesAdded} new added, ${data.summary.articlesSkipped} duplicates skipped.`
        );
      }
    } catch {
      setSyncMsg(
        locale === "bn"
          ? "সংবাদ সংগ্রহে সাময়িক সমস্যা হয়েছে — পূর্বের যাচাইকৃত সংবাদ প্রদর্শিত হচ্ছে।"
          : "Temporary sync error — showing previously verified articles."
      );
    } finally {
      setSyncing(false);
    }
  };

  const formatDateDhaka = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
        timeZone: "Asia/Dhaka",
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  const renderTypeBadge = (type: NewsArticleRecord["content_type"]) => {
    if (type === "research_finding") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
          <FlaskConical className="h-3 w-3" />
          {t.common.researchBadge}
        </span>
      );
    }
    if (type === "medical_recommendation") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          <Stethoscope className="h-3 w-3" />
          {t.common.recommendationBadge}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
        <Globe2 className="h-3 w-3" />
        {t.common.publicUpdateBadge}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Control Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === "bn"
                  ? "WHO, রক্তচাপ, কোলেস্টেরল বা গবেষণার বিষয় খুঁজুন..."
                  : "Search WHO, blood pressure, cholesterol, PubMed..."
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              aria-label="Filter by content type"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">
                {locale === "bn" ? "সব ধরন (গবেষণা ও নির্দেশিকা)" : "All Types"}
              </option>
              <option value="research_finding">{t.common.researchBadge}</option>
              <option value="medical_recommendation">{t.common.recommendationBadge}</option>
              <option value="public_health_update">{t.common.publicUpdateBadge}</option>
            </select>

            <button
              type="button"
              onClick={handleSync}
              disabled={syncing}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
              <span>{syncing ? t.common.syncing : t.common.syncNews}</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCategory(c.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === c.key
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {locale === "bn" ? c.bn : c.en}
            </button>
          ))}
        </div>

        {/* Schedule & Sync Metadata */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              {locale === "bn"
                ? "স্বয়ংক্রিয় আপডেট: প্রতিদিন সকাল ৬:০০টা (Asia/Dhaka)"
                : "Automated Daily Sync: 6:00 AM Asia/Dhaka (00:00 UTC)"}
            </span>
          </div>
          {lastSync && (
            <span>
              {locale === "bn" ? "সর্বশেষ যাচাই:" : "Last checked:"}{" "}
              {formatDateDhaka(lastSync.run_at)}
            </span>
          )}
        </div>
        {syncMsg && (
          <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
            {syncMsg}
          </p>
        )}
      </div>

      {/* Featured Stories */}
      {featured.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50/60 to-white p-5 shadow-sm dark:border-emerald-900/60 dark:from-emerald-950/30 dark:to-slate-900"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  {renderTypeBadge(article.content_type)}
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    {t.common.aiSummaryLabel}
                  </span>
                </div>

                <h2 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {locale === "bn" ? article.title_bn : article.title}
                </h2>
                {locale === "bn" && (
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {article.title}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {locale === "bn" ? article.summary_bn : article.summary_en}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 text-xs dark:border-slate-800">
                <div className="text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {article.source_name}
                  </span>{" "}
                  • {formatDateDhaka(article.published_at)}
                </div>
                <a
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  <span>{t.common.originalSource}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Latest News Grid */}
      {regular.length === 0 && featured.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <BookOpen className="mx-auto mb-2 h-8 w-8 text-slate-400" />
          {locale === "bn"
            ? "এই ফিল্টারে কোনো সংবাদ পাওয়া যায়নি। অন্য বিষয় নির্বাচন করে দেখুন।"
            : "No articles match this filter. Try clearing your search or choosing another topic."}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {regular.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800"
            >
              <div>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
                  {renderTypeBadge(article.content_type)}
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {formatDateDhaka(article.published_at)}
                  </span>
                </div>

                <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
                  {locale === "bn" ? article.title_bn : article.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {locale === "bn" ? article.summary_bn : article.summary_en}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{article.is_ai_summary ? t.common.aiSummaryLabel : ""}</span>
                  <span>
                    {locale === "bn" ? "সংগৃহীত:" : "Fetched:"} {formatDateDhaka(article.fetched_at)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-semibold text-slate-700 dark:text-slate-200">
                    {article.source_name}
                  </span>
                  <a
                    href={article.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-400"
                  >
                    <span>{t.common.originalSource}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
