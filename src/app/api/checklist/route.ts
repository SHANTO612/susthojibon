import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

function getTodayDhaka(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId") || "default";
    const dateDhaka = getTodayDhaka();

    const row = await db.first<{ completed_ids_json: string }>(
      "SELECT completed_ids_json FROM checklist_progress WHERE session_id = ? AND date_dhaka = ?",
      [sessionId, dateDhaka]
    );

    return NextResponse.json({
      dateDhaka,
      completedIds: row ? (JSON.parse(row.completed_ids_json) as string[]) : [],
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load checklist" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { sessionId?: string; completedIds?: string[] };
    const sessionId = body.sessionId || "default";
    const completedIds = Array.isArray(body.completedIds) ? body.completedIds : [];
    const dateDhaka = getTodayDhaka();

    const db = await getDb();
    await ensureSeeded(db);

    await db.run(
      `INSERT INTO checklist_progress (session_id, date_dhaka, completed_ids_json, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(session_id, date_dhaka) DO UPDATE SET
         completed_ids_json = excluded.completed_ids_json,
         updated_at = excluded.updated_at`,
      [sessionId, dateDhaka, JSON.stringify(completedIds), new Date().toISOString()]
    );

    return NextResponse.json({ dateDhaka, completedIds });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save checklist" },
      { status: 500 }
    );
  }
}
