import test from "node:test";
import assert from "node:assert/strict";
import { generateBangladeshiDietPlan, calculateBmiAndTdee } from "../src/lib/diet-engine.ts";
import { askNutritionAssistant } from "../src/lib/ai-assistant.ts";
import { getDb } from "../src/lib/db.ts";
import { ensureSeeded } from "../src/lib/seed.ts";

test("Diet planner generates 5 meals within budget presets ৳100–৳300 across daily variations", () => {
  for (const budget of [100, 150, 200, 250, 300]) {
    for (const v of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) {
      const plan = generateBangladeshiDietPlan(budget, "balanced", undefined, undefined, v);
      assert.equal(plan.meals.length, 5, `Expected 5 meals for budget ${budget}`);
      assert.ok(plan.totalCalories > 800, "Total calories should be meaningful");
      assert.ok(plan.totalCostBdt <= budget + 5, `Cost ${plan.totalCostBdt} should stay within budget ${budget} (variation ${v})`);
      const names = plan.meals.flatMap((m) => m.items.map((i) => i.name_en.toLowerCase()));
      assert.ok(!names.some((n) => n.includes("salmon") || n.includes("avocado")), "No expensive imported foods");
    }
  }
  const dayA = generateBangladeshiDietPlan(150, "balanced", undefined, undefined, 0);
  const dayB = generateBangladeshiDietPlan(150, "balanced", undefined, undefined, 1);
  const itemsA = dayA.meals.flatMap((m) => m.items.map((i) => i.foodId)).join(",");
  const itemsB = dayB.meals.flatMap((m) => m.items.map((i) => i.foodId)).join(",");
  assert.notEqual(itemsA, itemsB, "Different days/variations should rotate meals");
});

test("Diet planner respects vegetarian preference and egg/fish allergies", () => {
  const plan = generateBangladeshiDietPlan(200, "heart_bp", {
    food_preferences: "vegetarian",
    food_allergies: ["egg", "fish", "peanut"],
    bp_status: "high",
  });
  const ids = plan.meals.flatMap((m) => m.items.map((i) => i.foodId));
  assert.ok(!ids.includes("food-egg-boiled"));
  assert.ok(!ids.includes("food-fish-rui"));
  assert.ok(!ids.includes("food-fish-tilapia"));
  assert.ok(!ids.includes("food-nuts-peanut"));
  assert.ok(plan.medicalCaution_bn && plan.medicalCaution_en, "Should include medical caution when high BP set");
});

test("BMI and TDEE calculator produces valid numbers", () => {
  const res = calculateBmiAndTdee({ age: 30, gender: "male", height_cm: 170, weight_kg: 70, activity_level: "moderate" });
  assert.ok(res);
  assert.equal(res.bmi, 24.2);
  assert.ok(res.tdee > 1800 && res.tdee < 3000);
});

test("AI assistant handles Bengali prompts and emergency warning safely", async () => {
  const prevGemini = process.env.GEMINI_API_KEY;
  const prevGroq = process.env.GROQ_API_KEY;
  process.env.GEMINI_API_KEY = "";
  process.env.GROQ_API_KEY = "";

  try {
    const riceAns = await askNutritionAssistant("ভাত খেলে কি ওজন বাড়ে?");
    assert.equal(riceAns.language, "bn");
    assert.ok(riceAns.reply.includes("ভাত"));
    assert.ok(riceAns.references.length > 0);

    const emergencyAns = await askNutritionAssistant("হঠাৎ বুকে ব্যথা ও শ্বাসকষ্ট হচ্ছে");
    assert.ok(emergencyAns.reply.includes("৯৯৯"));

    const saltAns = await askNutritionAssistant("How much salt should I eat daily?", "en");
    assert.equal(saltAns.language, "en");
    assert.ok(saltAns.reply.includes("2,000 mg"));
  } finally {
    process.env.GEMINI_API_KEY = prevGemini;
    process.env.GROQ_API_KEY = prevGroq;
  }
});

test("Database migration and idempotent seeding work on local SQLite", async () => {
  const db = await getDb();
  await ensureSeeded(db);
  const foodCount = await db.first("SELECT COUNT(*) as count FROM foods");
  const shakCount = await db.first("SELECT COUNT(*) as count FROM foods WHERE category = 'leafy_greens'");
  const newsCount = await db.first("SELECT COUNT(*) as count FROM news_articles");
  assert.ok(Number(foodCount.count) >= 70, `Expected >=70 foods, got ${foodCount.count}`);
  assert.ok(Number(shakCount.count) >= 12, `Expected >=12 leafy greens, got ${shakCount.count}`);
  assert.ok(Number(newsCount.count) >= 8);
});
