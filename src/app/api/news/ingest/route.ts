import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { runHealthNewsIngestion } from "@/lib/news-aggregator";
import { getRuntimeEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const cronSecret = await getRuntimeEnv("CRON_SECRET");
    const authHeader = req.headers.get("x-cron-secret");
    const isSameOrigin = req.headers.get("sec-fetch-site") === "same-origin";

    if (cronSecret && cronSecret !== "change-me-in-production" && !isSameOrigin && authHeader !== cronSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = await getDb();
    await ensureSeeded(db);
    const summary = await runHealthNewsIngestion(db, "manual");
    return NextResponse.json({ ok: true, summary });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Ingestion failed" },
      { status: 500 }
    );
  }
}
