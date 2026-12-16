import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { FoodItem } from "@/lib/data/foods";
import {
  generateBangladeshiDietPlan,
  type DietGoal,
  type ProfileInput,
} from "@/lib/diet-engine";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const { searchParams } = new URL(req.url);
    const profileId = searchParams.get("profileId");
    const rows = profileId
      ? await db.all<{
          id: string;
          budget_bdt: number;
          goal: string;
          plan_json: string;
          total_calories: number;
          total_cost_bdt: number;
          created_at: string;
        }>(
          "SELECT * FROM saved_diet_plans WHERE profile_id = ? ORDER BY created_at DESC LIMIT 5",
          [profileId]
        )
      : await db.all<{
          id: string;
          budget_bdt: number;
          goal: string;
          plan_json: string;
          total_calories: number;
          total_cost_bdt: number;
          created_at: string;
        }>("SELECT * FROM saved_diet_plans ORDER BY created_at DESC LIMIT 5");

    const plans = rows.map((r) => ({
      ...r,
      plan: JSON.parse(r.plan_json),
    }));

    return NextResponse.json({ plans });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load saved plans" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      budgetBdt?: number;
      goal?: DietGoal;
      profileId?: string;
      profile?: ProfileInput;
      save?: boolean;
      variation?: number;
    };

    const db = await getDb();
    await ensureSeeded(db);

    const foods = await db.all<FoodItem>("SELECT * FROM foods");
    let profile: ProfileInput | undefined = body.profile;

    if (!profile && body.profileId) {
      const savedProfile = await db.first<{
        age: number | null;
        gender: string | null;
        height_cm: number | null;
        weight_kg: number | null;
        activity_level: string | null;
        daily_budget_bdt: number | null;
        food_preferences: string | null;
        food_allergies: string | null;
        health_goals: string | null;
        bp_status: string | null;
        cholesterol_status: string | null;
        diabetes_status: string | null;
      }>("SELECT * FROM user_profiles WHERE id = ?", [body.profileId]);

      if (savedProfile) {
        profile = {
          age: savedProfile.age ?? undefined,
          gender: savedProfile.gender ?? undefined,
          height_cm: savedProfile.height_cm ?? undefined,
          weight_kg: savedProfile.weight_kg ?? undefined,
          activity_level: (savedProfile.activity_level as ProfileInput["activity_level"]) ?? undefined,
          daily_budget_bdt: savedProfile.daily_budget_bdt ?? undefined,
          food_preferences: (savedProfile.food_preferences as ProfileInput["food_preferences"]) ?? "all",
          food_allergies: savedProfile.food_allergies
            ? savedProfile.food_allergies.split(",").map((s) => s.trim()).filter(Boolean)
            : [],
          health_goals: (savedProfile.health_goals as DietGoal) ?? undefined,
          bp_status: (savedProfile.bp_status as ProfileInput["bp_status"]) ?? undefined,
          cholesterol_status: (savedProfile.cholesterol_status as ProfileInput["cholesterol_status"]) ?? undefined,
          diabetes_status: (savedProfile.diabetes_status as ProfileInput["diabetes_status"]) ?? undefined,
        };
      }
    }

    const budget = Number(body.budgetBdt || profile?.daily_budget_bdt || 150);
    const goal: DietGoal = body.goal || profile?.health_goals || "balanced";
    const plan = generateBangladeshiDietPlan(budget, goal, profile, foods, body.variation);

    if (body.save !== false) {
      const planId = `plan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      await db.run(
        `INSERT INTO saved_diet_plans (
          id, profile_id, budget_bdt, goal, plan_json, total_calories, total_cost_bdt, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          planId,
          body.profileId || "anonymous",
          plan.budgetBdt,
          plan.goal,
          JSON.stringify(plan),
          plan.totalCalories,
          plan.totalCostBdt,
          new Date().toISOString(),
        ]
      );
    }

    return NextResponse.json({ plan });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate diet plan" },
      { status: 500 }
    );
  }
}
