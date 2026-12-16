import { XMLParser } from "fast-xml-parser";
import type { UnifiedDb } from "./db";
import type { NewsArticleRecord } from "./data/seed-news";
import { getRuntimeEnv } from "./env";

export interface NewsSourceConfig {
  id: string;
  name: string;
  url: string;
  kind: "rss" | "pubmed";
  defaultType: "research_finding" | "medical_recommendation" | "public_health_update";
}

export const HEALTH_NEWS_SOURCES: NewsSourceConfig[] = [
  {
    id: "who-news",
    name: "World Health Organization (WHO)",
    url: "https://www.who.int/rss-feeds/news-english.xml",
    kind: "rss",
    defaultType: "public_health_update",
  },
  {
    id: "cdc-news",
    name: "Centers for Disease Control and Prevention (CDC)",
    url: "https://tools.cdc.gov/api/v2/resources/media/132608.rss",
    kind: "rss",
    defaultType: "public_health_update",
  },
  {
    id: "sciencedaily-nutrition",
    name: "ScienceDaily Nutrition Research",
    url: "https://www.sciencedaily.com/rss/health_medicine/nutrition.xml",
    kind: "rss",
    defaultType: "research_finding",
  },
  {
    id: "sciencedaily-heart",
    name: "ScienceDaily Heart Disease Research",
    url: "https://www.sciencedaily.com/rss/health_medicine/heart_disease.xml",
    kind: "rss",
    defaultType: "research_finding",
  },
  {
    id: "sciencedaily-health",
    name: "ScienceDaily Health & Medicine",
    url: "https://www.sciencedaily.com/rss/health_medicine.xml",
    kind: "rss",
    defaultType: "research_finding",
  },
  {
    id: "pubmed-cardio-nutrition",
    name: "PubMed (NCBI Nutrition & Heart Research)",
    url: "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(hypertension+OR+cholesterol+OR+nutrition+OR+diet+OR+diabetes)+AND+humans[mh]&retmax=6&sort=date&retmode=json",
    kind: "pubmed",
    defaultType: "research_finding",
  },
];

const CATEGORY_KEYWORDS: Array<{ category: NewsArticleRecord["category"]; words: string[] }> = [
  { category: "blood_pressure", words: ["blood pressure", "hypertension", "sodium", "salt", "dash"] },
  { category: "cholesterol", words: ["cholesterol", "ldl", "hdl", "triglyceride", "lipid", "statin"] },
  { category: "heart_health", words: ["heart", "cardiovascular", "stroke", "coronary", "cardiac"] },
  { category: "diabetes", words: ["diabetes", "blood sugar", "glucose", "insulin", "glycemic"] },
  { category: "nutrition", words: ["nutrition", "diet", "fiber", "protein", "vitamin", "vegetable", "fruit", "food"] },
  { category: "obesity", words: ["obesity", "overweight", "weight loss", "bmi"] },
  { category: "mental_health", words: ["mental health", "stress", "anxiety", "depression", "sleep"] },
  { category: "exercise", words: ["exercise", "physical activity", "walking", "aerobic", "fitness"] },
  { category: "food_safety", words: ["food safety", "contamination", "foodborne", "hygiene", "water"] },
  { category: "research", words: ["study", "trial", "research", "meta-analysis", "cohort", "findings"] },
];

const CATEGORY_BN_LABELS: Record<NewsArticleRecord["category"], string> = {
  nutrition: "পুষ্টি ও খাদ্য",
  heart_health: "হৃদযন্ত্রের স্বাস্থ্য",
  blood_pressure: "উচ্চ রক্তচাপ",
  cholesterol: "কোলেস্টেরল",
  diabetes: "ডায়াবেটিস",
  obesity: "ওজন নিয়ন্ত্রণ",
  mental_health: "মানসিক স্বাস্থ্য ও ঘুম",
  exercise: "শারীরিক ব্যায়াম",
  food_safety: "নিরাপদ খাদ্য",
  research: "চিকিৎসা গবেষণা",
  lifestyle: "সুস্থ জীবনযাপন",
};

function stripHtml(input: string): string {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function classifyCategory(title: string, summary: string): NewsArticleRecord["category"] {
  const hay = `${title} ${summary}`.toLowerCase();
  for (const entry of CATEGORY_KEYWORDS) {
    if (entry.words.some((w) => hay.includes(w))) {
      return entry.category;
    }
  }
  return "lifestyle";
}

function classifyContentType(
  title: string,
  summary: string,
  fallback: NewsArticleRecord["content_type"]
): NewsArticleRecord["content_type"] {
  const hay = `${title} ${summary}`.toLowerCase();
  if (/(study|trial|meta-analysis|cohort|researchers|journal|pubmed)/.test(hay)) {
    return "research_finding";
  }
  if (/(guideline|recommend|guidance|should|advice|prevent)/.test(hay)) {
    return "medical_recommendation";
  }
  return fallback;
}

function makeDedupHash(title: string, url: string): string {
  const norm = `${title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60)}|${url.trim().toLowerCase()}`;
  let h = 2166136261;
  for (let i = 0; i < norm.length; i++) {
    h ^= norm.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `h-${(h >>> 0).toString(16)}`;
}

async function generateBengaliSummary(
  title: string,
  summaryEn: string,
  sourceName: string,
  category: NewsArticleRecord["category"],
  contentType: NewsArticleRecord["content_type"]
): Promise<{ titleBn: string; summaryBn: string }> {
  const geminiKey = await getRuntimeEnv("GEMINI_API_KEY");
  const groqKey = await getRuntimeEnv("GROQ_API_KEY");
  const mode = (await getRuntimeEnv("AI_PROVIDER")) || "auto";

  const prompt = `Translate and summarize this verified medical/health news accurately into simple, clear Bengali for middle-class readers in Bangladesh.
NEVER add facts, cures, or claims not present in the source text.
Return strictly JSON: {"title_bn": "...", "summary_bn": "..."} (summary_bn should be 2-3 clear Bengali sentences).
Source: ${sourceName}
Type: ${contentType}
Title: ${title}
Summary: ${summaryEn.slice(0, 800)}`;

  if ((mode === "auto" || mode === "gemini") && geminiKey) {
    try {
      const model = (await getRuntimeEnv("GEMINI_MODEL")) || "gemini-2.5-flash";
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, responseMimeType: "application/json" },
          }),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text) as { title_bn?: string; summary_bn?: string };
          if (parsed.title_bn && parsed.summary_bn) {
            return { titleBn: parsed.title_bn, summaryBn: parsed.summary_bn };
          }
        }
      }
    } catch {
      // Fall through to Groq or deterministic fallback
    }
  }

  if ((mode === "auto" || mode === "groq") && groqKey) {
    try {
      const model = (await getRuntimeEnv("GROQ_MODEL")) || "llama-3.1-8b-instant";
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: prompt }],
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          const parsed = JSON.parse(text) as { title_bn?: string; summary_bn?: string };
          if (parsed.title_bn && parsed.summary_bn) {
            return { titleBn: parsed.title_bn, summaryBn: parsed.summary_bn };
          }
        }
      }
    } catch {
      // Fall through to deterministic fallback
    }
  }

  const catBn = CATEGORY_BN_LABELS[category];
  const typeBn =
    contentType === "research_finding"
      ? "গবেষণা তথ্য"
      : contentType === "medical_recommendation"
      ? "স্বাস্থ্য নির্দেশিকা"
      : "জনস্বাস্থ্য আপডেট";

  const titleBn = `[${catBn}] ${title}`;
  const cleanSummary = summaryEn.slice(0, 260) + (summaryEn.length > 260 ? "..." : "");
  const summaryBn = `${sourceName} থেকে প্রকাশিত ${typeBn} (${catBn} বিষয়ক)। মূল প্রতিবেদন অনুযায়ী: "${cleanSummary}" — বিস্তারিত ও সঠিক প্রেক্ষাপটের জন্য নিচের মূল উৎসের লিংকটি দেখুন।`;

  return { titleBn, summaryBn };
}

interface RawFetchedItem {
  title: string;
  summary: string;
  url: string;
  publishedAt: string;
}

async function fetchRssFeed(url: string): Promise<RawFetchedItem[]> {
  const res = await fetch(url, {
    headers: { "User-Agent": "SusthoJibonHealthAggregator/1.0 (+https://susthojibon.pages.dev)" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const parsed = parser.parse(xml) as Record<string, unknown>;

  const items: RawFetchedItem[] = [];
  const rssChannel = (parsed.rss as Record<string, unknown> | undefined)?.channel as
    | Record<string, unknown>
    | undefined;
  const atomFeed = parsed.feed as Record<string, unknown> | undefined;

  if (rssChannel?.item) {
    const rawItems = Array.isArray(rssChannel.item) ? rssChannel.item : [rssChannel.item];
    for (const it of rawItems.slice(0, 5)) {
      const rec = it as Record<string, unknown>;
      const title = stripHtml(String(rec.title ?? ""));
      const link = String(rec.link ?? "").trim();
      const desc = stripHtml(String(rec.description ?? rec["content:encoded"] ?? title));
      const pubDate = String(rec.pubDate ?? rec["dc:date"] ?? new Date().toISOString());
      if (title && link.startsWith("http")) {
        items.push({
          title,
          summary: desc || title,
          url: link,
          publishedAt: new Date(pubDate).toISOString(),
        });
      }
    }
  } else if (atomFeed?.entry) {
    const rawEntries = Array.isArray(atomFeed.entry) ? atomFeed.entry : [atomFeed.entry];
    for (const en of rawEntries.slice(0, 5)) {
      const rec = en as Record<string, unknown>;
      const title = stripHtml(String(rec.title ?? ""));
      let link = "";
      if (typeof rec.link === "string") link = rec.link;
      else if (Array.isArray(rec.link)) {
        const alt = rec.link.find((l) => (l as Record<string, string>)["@_href"]) as
          | Record<string, string>
          | undefined;
        link = alt?.["@_href"] ?? "";
      } else if (rec.link && typeof rec.link === "object") {
        link = (rec.link as Record<string, string>)["@_href"] ?? "";
      }
      const desc = stripHtml(String(rec.summary ?? rec.content ?? title));
      const pubDate = String(rec.updated ?? rec.published ?? new Date().toISOString());
      if (title && link.startsWith("http")) {
        items.push({
          title,
          summary: desc || title,
          url: link,
          publishedAt: new Date(pubDate).toISOString(),
        });
      }
    }
  }

  return items;
}

async function fetchPubMedItems(searchUrl: string): Promise<RawFetchedItem[]> {
  const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(8000) });
  if (!searchRes.ok) throw new Error(`PubMed search HTTP ${searchRes.status}`);
  const searchJson = (await searchRes.json()) as { esearchresult?: { idlist?: string[] } };
  const ids = searchJson.esearchresult?.idlist ?? [];
  if (ids.length === 0) return [];

  const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(",")}&retmode=json`;
  const sumRes = await fetch(summaryUrl, { signal: AbortSignal.timeout(8000) });
  if (!sumRes.ok) throw new Error(`PubMed summary HTTP ${sumRes.status}`);
  const sumJson = (await sumRes.json()) as {
    result?: Record<string, { title?: string; pubdate?: string; fulljournalname?: string }>;
  };

  const items: RawFetchedItem[] = [];
  for (const id of ids) {
    const doc = sumJson.result?.[id];
    if (!doc?.title) continue;
    const title = stripHtml(doc.title);
    const journal = doc.fulljournalname || "Peer-Reviewed Medical Journal";
    const pubDate = doc.pubdate ? new Date(doc.pubdate) : new Date();
    const validIso = Number.isNaN(pubDate.getTime())
      ? new Date().toISOString()
      : pubDate.toISOString();
    items.push({
      title,
      summary: `Peer-reviewed research entry indexed in PubMed (${journal}). Review the primary PubMed abstract for methodology, sample size, and clinical context.`,
      url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
      publishedAt: validIso,
    });
  }
  return items;
}

export interface IngestSummary {
  sourcesChecked: number;
  articlesAdded: number;
  articlesSkipped: number;
  errors: string[];
}

export async function runHealthNewsIngestion(
  db: UnifiedDb,
  triggerType: "cron" | "manual" = "manual"
): Promise<IngestSummary> {
  const sourcesChecked = HEALTH_NEWS_SOURCES.length;
  let articlesAdded = 0;
  let articlesSkipped = 0;
  const errors: string[] = [];
  const fetchedAt = new Date().toISOString();

  const settled = await Promise.allSettled(
    HEALTH_NEWS_SOURCES.map(async (source) => {
      const rawItems =
        source.kind === "pubmed"
          ? await fetchPubMedItems(source.url)
          : await fetchRssFeed(source.url);
      return { source, rawItems };
    })
  );

  for (let i = 0; i < settled.length; i++) {
    const res = settled[i];
    const source = HEALTH_NEWS_SOURCES[i];
    if (res.status === "rejected") {
      errors.push(`${source.name}: ${res.reason instanceof Error ? res.reason.message : "Fetch failed"}`);
      continue;
    }

    for (const item of res.value.rawItems) {
      const dedupHash = makeDedupHash(item.title, item.url);
      const existing = await db.first<{ id: string }>(
        "SELECT id FROM news_articles WHERE source_url = ? OR dedup_hash = ?",
        [item.url, dedupHash]
      );
      if (existing) {
        articlesSkipped++;
        continue;
      }

      const category = classifyCategory(item.title, item.summary);
      const contentType = classifyContentType(item.title, item.summary, source.defaultType);
      const { titleBn, summaryBn } = await generateBengaliSummary(
        item.title,
        item.summary,
        source.name,
        category,
        contentType
      );

      const id = `news-${dedupHash}-${Date.now().toString(36)}`;
      await db.run(
        `INSERT OR IGNORE INTO news_articles (
          id, title, title_bn, summary_en, summary_bn, source_name, source_url,
          category, content_type, is_ai_summary, is_featured, published_at, fetched_at, dedup_hash
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          item.title,
          titleBn,
          item.summary.slice(0, 600),
          summaryBn,
          source.name,
          item.url,
          category,
          contentType,
          1,
          articlesAdded === 0 ? 1 : 0,
          item.publishedAt,
          fetchedAt,
          dedupHash,
        ]
      );
      articlesAdded++;
    }
  }

  await db.run(
    `INSERT INTO ingestion_logs (
      id, run_at, trigger_type, sources_checked, articles_added, articles_skipped, status, details
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      `ingest-${Date.now()}`,
      fetchedAt,
      triggerType,
      sourcesChecked,
      articlesAdded,
      articlesSkipped,
      errors.length === sourcesChecked ? "partial_error" : "ok",
      errors.length > 0 ? errors.join(" | ") : "Completed daily health news sync.",
    ]
  );

  return { sourcesChecked, articlesAdded, articlesSkipped, errors };
}
