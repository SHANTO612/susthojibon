import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { runHealthNewsIngestion } from "@/lib/news-aggregator";
import { getRuntimeEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

async function handleCron(req: NextRequest) {
  const cronSecret = await getRuntimeEnv("CRON_SECRET");
  const provided =
    req.headers.get("x-cron-secret") ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
    new URL(req.url).searchParams.get("secret");

  if (cronSecret && cronSecret !== "change-me-in-production" && provided !== cronSecret) {
    return NextResponse.json({ error: "Unauthorized cron trigger" }, { status: 401 });
  }

  const db = await getDb();
  await ensureSeeded(db);
  const summary = await runHealthNewsIngestion(db, "cron");
  return NextResponse.json({
    ok: true,
    schedule: "0 0 * * * UTC (06:00 AM Asia/Dhaka)",
    summary,
  });
}

export async function GET(req: NextRequest) {
  return handleCron(req);
}

export async function POST(req: NextRequest) {
  return handleCron(req);
}
