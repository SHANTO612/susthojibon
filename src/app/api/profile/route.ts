import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const { searchParams } = new URL(req.url);
    const profileId = searchParams.get("profileId");
    if (!profileId) {
      return NextResponse.json({ profile: null });
    }

    const profile = await db.first("SELECT * FROM user_profiles WHERE id = ?", [profileId]);
    return NextResponse.json({ profile: profile ?? null });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load profile" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      id?: string;
      age?: number | null;
      gender?: string | null;
      height_cm?: number | null;
      weight_kg?: number | null;
      activity_level?: string | null;
      daily_budget_bdt?: number | null;
      food_preferences?: string | null;
      food_allergies?: string | null;
      dietary_restrictions?: string | null;
      health_goals?: string | null;
      bp_status?: string | null;
      cholesterol_status?: string | null;
      diabetes_status?: string | null;
      other_conditions?: string | null;
    };

    const profileId = body.id || `prof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const db = await getDb();
    await ensureSeeded(db);

    const updatedAt = new Date().toISOString();
    await db.run(
      `INSERT INTO user_profiles (
        id, age, gender, height_cm, weight_kg, activity_level, daily_budget_bdt,
        food_preferences, food_allergies, dietary_restrictions, health_goals,
        bp_status, cholesterol_status, diabetes_status, other_conditions, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        age = excluded.age,
        gender = excluded.gender,
        height_cm = excluded.height_cm,
        weight_kg = excluded.weight_kg,
        activity_level = excluded.activity_level,
        daily_budget_bdt = excluded.daily_budget_bdt,
        food_preferences = excluded.food_preferences,
        food_allergies = excluded.food_allergies,
        dietary_restrictions = excluded.dietary_restrictions,
        health_goals = excluded.health_goals,
        bp_status = excluded.bp_status,
        cholesterol_status = excluded.cholesterol_status,
        diabetes_status = excluded.diabetes_status,
        other_conditions = excluded.other_conditions,
        updated_at = excluded.updated_at`,
      [
        profileId,
        body.age ?? null,
        body.gender ?? null,
        body.height_cm ?? null,
        body.weight_kg ?? null,
        body.activity_level ?? "light",
        body.daily_budget_bdt ?? 150,
        body.food_preferences ?? "all",
        body.food_allergies ?? "",
        body.dietary_restrictions ?? "",
        body.health_goals ?? "balanced",
        body.bp_status ?? "unknown",
        body.cholesterol_status ?? "unknown",
        body.diabetes_status ?? "unknown",
        body.other_conditions ?? "",
        updatedAt,
      ]
    );

    const saved = await db.first("SELECT * FROM user_profiles WHERE id = ?", [profileId]);
    return NextResponse.json({ profile: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save profile" },
      { status: 500 }
    );
  }
}
