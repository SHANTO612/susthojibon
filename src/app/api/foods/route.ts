import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { FoodItem } from "@/lib/data/foods";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const season = searchParams.get("season");
    const q = searchParams.get("q")?.trim();
    const bpFriendly = searchParams.get("bp_friendly");
    const cholesterolFriendly = searchParams.get("cholesterol_friendly");

    const where: string[] = [];
    const params: unknown[] = [];

    if (category && category !== "all") {
      where.push("category = ?");
      params.push(category);
    }
    if (season && season !== "all") {
      where.push("seasonality = ?");
      params.push(season);
    }
    if (bpFriendly === "1") {
      where.push("bp_friendly = 1");
    }
    if (cholesterolFriendly === "1") {
      where.push("cholesterol_friendly = 1");
    }
    if (q) {
      where.push("(name_bn LIKE ? OR name_en LIKE ? OR alternatives_bn LIKE ? OR alternatives_en LIKE ?)");
      const like = `%${q}%`;
      params.push(like, like, like, like);
    }

    const whereClause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
    const foods = await db.all<FoodItem>(
      `SELECT * FROM foods ${whereClause} ORDER BY heart_healthy_score DESC, estimated_cost_bdt ASC`,
      params
    );

    return NextResponse.json({ foods });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load food database" },
      { status: 500 }
    );
  }
}
