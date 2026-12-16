"use client";

import React, { useEffect, useState } from "react";
import {
  Utensils,
  Wallet,
  Sparkles,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Leaf,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useApp } from "./AppProvider";
import type { DailyDietPlan, DietGoal, ProfileInput } from "@/lib/diet-engine";

const BUDGET_PRESETS = [100, 150, 200, 250, 300];

const GOAL_OPTIONS: Array<{ value: DietGoal; bn: string; en: string }> = [
  { value: "balanced", bn: "সুষম ও পারিবারিক পুষ্টি", en: "Balanced Family Nutrition" },
  { value: "weight_loss", bn: "স্বাস্থ্যকর ওজন নিয়ন্ত্রণ", en: "Healthy Weight Management" },
  { value: "heart_bp", bn: "উচ্চ রক্তচাপ বান্ধব (কম লবণ)", en: "Blood Pressure Friendly (Low Salt)" },
  { value: "cholesterol_control", bn: "কোলেস্টেরল নিয়ন্ত্রণ (উচ্চ ফাইবার)", en: "Cholesterol Control (High Fiber)" },
  { value: "diabetes_friendly", bn: "শর্করা/ডায়াবেটিস বান্ধব", en: "Blood Sugar Friendly" },
];

export function DietPlannerWidget({
  initialPlan,
  compact = false,
}: {
  initialPlan: DailyDietPlan;
  compact?: boolean;
}) {
  const { locale, profileId, t } = useApp();
  const [budget, setBudget] = useState<number>(initialPlan.budgetBdt || 150);
  const [goal, setGoal] = useState<DietGoal>(initialPlan.goal || "balanced");
  const [plan, setPlan] = useState<DailyDietPlan>(initialPlan);
  const [variation, setVariation] = useState<number>(initialPlan.variation);
  const [loading, setLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState<string | null>(null);

  const [profile, setProfile] = useState<ProfileInput>({
    age: undefined,
    gender: "",
    height_cm: undefined,
    weight_kg: undefined,
    activity_level: "light",
    food_preferences: "all",
    food_allergies: [],
    bp_status: "unknown",
    cholesterol_status: "unknown",
    diabetes_status: "unknown",
  });

  useEffect(() => {
    if (!profileId || compact) return;
    fetch(`/api/profile?profileId=${encodeURIComponent(profileId)}`)
      .then((r) => r.json() as Promise<{ profile?: Record<string, unknown> | null }>)
      .then((data) => {
        if (data.profile) {
          const p = data.profile;
          setProfile({
            age: p.age ? Number(p.age) : undefined,
            gender: (p.gender as string) || "",
            height_cm: p.height_cm ? Number(p.height_cm) : undefined,
            weight_kg: p.weight_kg ? Number(p.weight_kg) : undefined,
            activity_level: (p.activity_level as ProfileInput["activity_level"]) || "light",
            food_preferences: (p.food_preferences as ProfileInput["food_preferences"]) || "all",
            food_allergies: p.food_allergies
              ? String(p.food_allergies)
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              : [],
            bp_status: (p.bp_status as ProfileInput["bp_status"]) || "unknown",
            cholesterol_status: (p.cholesterol_status as ProfileInput["cholesterol_status"]) || "unknown",
            diabetes_status: (p.diabetes_status as ProfileInput["diabetes_status"]) || "unknown",
          });
          if (p.daily_budget_bdt) setBudget(Number(p.daily_budget_bdt));
          if (p.health_goals) setGoal(p.health_goals as DietGoal);
        }
      })
      .catch(() => {});
  }, [profileId, compact]);

  const generatePlan = async (
    nextBudget = budget,
    nextGoal = goal,
    nextProfile = showProfile ? profile : undefined,
    nextVariation = variation
  ) => {
    setLoading(true);
    try {
      const res = await fetch("/api/diet-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budgetBdt: nextBudget,
          goal: nextGoal,
          profileId,
          profile: nextProfile,
          variation: nextVariation,
          save: true,
        }),
      });
      const data = (await res.json()) as { plan?: DailyDietPlan };
      if (data.plan) {
        setPlan(data.plan);
        setVariation(data.plan.variation);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfileAndPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProfileSavedMsg(null);
    try {
      await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: profileId,
          age: profile.age ?? null,
          gender: profile.gender || null,
          height_cm: profile.height_cm ?? null,
          weight_kg: profile.weight_kg ?? null,
          activity_level: profile.activity_level || "light",
          daily_budget_bdt: budget,
          food_preferences: profile.food_preferences || "all",
          food_allergies: (profile.food_allergies || []).join(","),
          health_goals: goal,
          bp_status: profile.bp_status || "unknown",
          cholesterol_status: profile.cholesterol_status || "unknown",
          diabetes_status: profile.diabetes_status || "unknown",
        }),
      });
      await generatePlan(budget, goal, profile);
      setProfileSavedMsg(
        locale === "bn"
          ? "আপনার প্রোফাইল সংরক্ষিত হয়েছে ও ব্যক্তিগত খাদ্য তালিকা তৈরি হয়েছে।"
          : "Profile saved and personalized meal plan generated."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleAllergy = (allergy: string) => {
    const current = new Set(profile.food_allergies || []);
    if (current.has(allergy)) current.delete(allergy);
    else current.add(allergy);
    setProfile({ ...profile, food_allergies: Array.from(current) });
  };

  return (
    <div className="space-y-6">
      {/* Controls Card */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
              <Wallet className="h-4 w-4 text-emerald-600" />
              <span>
                {locale === "bn"
                  ? "দৈনিক খাবারের বাজেট নির্বাচন করুন (BDT ৳)"
                  : "Select Daily Food Budget (BDT ৳)"}
              </span>
            </label>
            <div className="flex flex-wrap gap-2">
              {BUDGET_PRESETS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setBudget(b);
                    generatePlan(b, goal);
                  }}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                    budget === b
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  ৳{b}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div>
              <label
                htmlFor="diet-goal-select"
                className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300"
              >
                {locale === "bn" ? "স্বাস্থ্য লক্ষ্য" : "Health Goal"}
              </label>
              <select
                id="diet-goal-select"
                value={goal}
                onChange={(e) => {
                  const next = e.target.value as DietGoal;
                  setGoal(next);
                  generatePlan(budget, next);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {GOAL_OPTIONS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {locale === "bn" ? g.bn : g.en}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                const nextVar = variation + 1;
                setVariation(nextVar);
                generatePlan(budget, goal, showProfile ? profile : undefined, nextVar);
              }}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              <span>{locale === "bn" ? "নতুন মেনু দেখুন" : "Try Another Menu"}</span>
            </button>
          </div>
        </div>

        <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {locale === "bn"
            ? `আজকের তারিখ (Asia/Dhaka): ${plan.dateDhaka} — প্রতিদিন স্বয়ংক্রিয়ভাবে নতুন সাশ্রয়ী মেনু পরিবর্তিত হয়।`
            : `Today's menu (${plan.dateDhaka} Asia/Dhaka) — rotates automatically each day, or click "Try Another Menu".`}
        </div>

        {/* Optional Personal Profile Toggle */}
        {!compact && (
          <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowProfile((v) => !v)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              <UserCheck className="h-4 w-4" />
              <span>
                {locale === "bn"
                  ? "ঐচ্ছিক ব্যক্তিগত প্রোফাইল (বয়স, উচ্চতা, ওজন, এলার্জি ও স্বাস্থ্য তথ্য)"
                  : "Optional Personal Profile (Age, Height, Weight, Allergies & Health Context)"}
              </span>
              {showProfile ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {showProfile && (
              <form
                onSubmit={handleSaveProfileAndPlan}
                className="mt-4 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:bg-slate-800/60"
              >
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "বয়স (বছর)" : "Age (years)"}
                  </label>
                  <input
                    type="number"
                    min={12}
                    max={100}
                    value={profile.age ?? ""}
                    onChange={(e) =>
                      setProfile({ ...profile, age: e.target.value ? Number(e.target.value) : undefined })
                    }
                    placeholder="e.g. 32"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "উচ্চতা (সে.মি.)" : "Height (cm)"}
                  </label>
                  <input
                    type="number"
                    min={100}
                    max={220}
                    value={profile.height_cm ?? ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        height_cm: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    placeholder="e.g. 168"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "ওজন (কেজি)" : "Weight (kg)"}
                  </label>
                  <input
                    type="number"
                    min={30}
                    max={200}
                    value={profile.weight_kg ?? ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        weight_kg: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    placeholder="e.g. 68"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "লিঙ্গ (ঐচ্ছিক)" : "Gender (Optional)"}
                  </label>
                  <select
                    value={profile.gender || ""}
                    onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="">{locale === "bn" ? "উল্লেখ না করি" : "Prefer not to say"}</option>
                    <option value="male">{locale === "bn" ? "পুরুষ" : "Male"}</option>
                    <option value="female">{locale === "bn" ? "নারী" : "Female"}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "শারীরিক পরিশ্রম" : "Activity Level"}
                  </label>
                  <select
                    value={profile.activity_level || "light"}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        activity_level: e.target.value as ProfileInput["activity_level"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="sedentary">{locale === "bn" ? "ডেস্ক/বসে কাজ" : "Sedentary"}</option>
                    <option value="light">{locale === "bn" ? "হালকা হাঁটাচলা" : "Lightly Active"}</option>
                    <option value="moderate">{locale === "bn" ? "মাঝারি পরিশ্রম" : "Moderate"}</option>
                    <option value="active">{locale === "bn" ? "বেশি কায়িক শ্রম" : "Very Active"}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "খাদ্যের পছন্দ" : "Food Preference"}
                  </label>
                  <select
                    value={profile.food_preferences || "all"}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        food_preferences: e.target.value as ProfileInput["food_preferences"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="all">{locale === "bn" ? "মাছ, ডিম, মুরগি ও সবজি" : "All (Fish, Egg, Chicken, Veg)"}</option>
                    <option value="fish_only">{locale === "bn" ? "কেবল মাছ ও সবজি" : "Fish & Vegetarian"}</option>
                    <option value="vegetarian">{locale === "bn" ? "নিরামিষ / উদ্ভিজ্জ" : "Vegetarian"}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "রক্তচাপ (ঐচ্ছিক)" : "Blood Pressure (Optional)"}
                  </label>
                  <select
                    value={profile.bp_status || "unknown"}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        bp_status: e.target.value as ProfileInput["bp_status"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="unknown">{locale === "bn" ? "জানা নেই / সাধারণ" : "Normal / Unknown"}</option>
                    <option value="elevated">{locale === "bn" ? "হালকা বেশি" : "Elevated"}</option>
                    <option value="high">{locale === "bn" ? "উচ্চ রক্তচাপ" : "High Blood Pressure"}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {locale === "bn" ? "কোলেস্টেরল / ডায়াবেটিস (ঐচ্ছিক)" : "Cholesterol / Diabetes"}
                  </label>
                  <select
                    value={profile.cholesterol_status || "unknown"}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        cholesterol_status: e.target.value as ProfileInput["cholesterol_status"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="unknown">{locale === "bn" ? "কোলেস্টেরল স্বাভাবিক/অজানা" : "Cholesterol Normal/Unknown"}</option>
                    <option value="borderline">{locale === "bn" ? "সীমান্তবর্তী কোলেস্টেরল" : "Borderline High"}</option>
                    <option value="high">{locale === "bn" ? "উচ্চ কোলেস্টেরল" : "High Cholesterol"}</option>
                  </select>
                </div>

                <div className="sm:col-span-2 lg:col-span-4">
                  <span className="mb-1.5 block text-xs font-semibold">
                    {locale === "bn" ? "খাদ্য এলার্জি (যদি থাকে):" : "Food Allergies (if any):"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "egg", bn: "ডিম", en: "Egg" },
                      { id: "fish", bn: "মাছ", en: "Fish" },
                      { id: "peanut", bn: "বাদাম", en: "Peanut" },
                      { id: "dairy", bn: "দুধ/দই", en: "Dairy" },
                    ].map((al) => {
                      const active = (profile.food_allergies || []).includes(al.id);
                      return (
                        <button
                          key={al.id}
                          type="button"
                          onClick={() => toggleAllergy(al.id)}
                          className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                            active
                              ? "bg-rose-600 text-white"
                              : "border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          }`}
                        >
                          {locale === "bn" ? al.bn : al.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2 lg:col-span-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700"
                  >
                    {locale === "bn"
                      ? "প্রোফাইল সংরক্ষণ ও ব্যক্তিগত মেনু তৈরি করুন"
                      : "Save Profile & Generate Personal Plan"}
                  </button>
                  {profileSavedMsg && (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {profileSavedMsg}
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Medical Caution if applicable */}
      {(plan.medicalCaution_bn || plan.medicalCaution_en) && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p>{locale === "bn" ? plan.medicalCaution_bn : plan.medicalCaution_en}</p>
        </div>
      )}

      {/* Summary KPI Bar */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
            {t.common.cost}
          </div>
          <div className="mt-1 text-xl font-extrabold text-emerald-700 dark:text-emerald-300">
            ৳{plan.totalCostBdt}
          </div>
          <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400">
            {locale === "bn" ? `বাজেট ৳${plan.budgetBdt}` : `Budget ৳${plan.budgetBdt}`}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">{t.common.calories}</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            {plan.totalCalories} kcal
          </div>
          {plan.targetCalories && (
            <div className="text-[11px] text-teal-600 dark:text-teal-400">
              {locale === "bn" ? `লক্ষ্য ~${plan.targetCalories}` : `Target ~${plan.targetCalories}`}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">{t.common.protein}</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            {plan.totalProteinG} g
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">{t.common.carbs}</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            {plan.totalCarbsG} g
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">{t.common.fiber}</div>
          <div className="mt-1 text-xl font-extrabold text-teal-700 dark:text-teal-400">
            {plan.totalFiberG} g
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">{t.common.sodium}</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            {plan.totalSodiumMg} mg
          </div>
          <div className="text-[11px] text-slate-500">
            {locale === "bn" ? "(রান্নার লবণ ছাড়া)" : "(excl. added salt)"}
          </div>
        </div>
      </div>

      {/* BMI Info Badge if available */}
      {plan.bmiInfo && (
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-sm text-teal-950 dark:border-teal-900/60 dark:bg-teal-950/30 dark:text-teal-200">
          <span className="font-bold">
            {locale === "bn" ? "আপনার আনুমানিক BMI ও ক্যালোরি চাহিদা:" : "Estimated BMI & Daily Energy:"}
          </span>{" "}
          BMI {plan.bmiInfo.bmi} (
          {locale === "bn" ? plan.bmiInfo.category_bn : plan.bmiInfo.category_en}) •{" "}
          {locale === "bn" ? `দৈনিক চাহিদা ~${plan.bmiInfo.tdee} kcal` : `Est. TDEE ~${plan.bmiInfo.tdee} kcal`}
        </div>
      )}

      {/* 5 Meal Slots */}
      <div className="grid gap-4 lg:grid-cols-2">
        {plan.meals.map((slot) => (
          <div
            key={slot.slot}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Utensils className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {locale === "bn" ? slot.title_bn : slot.title_en}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {locale === "bn" ? slot.time_bn : slot.time_en}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  ৳{slot.slotCostBdt}
                </div>
                <div className="text-xs text-slate-500">{slot.slotCalories} kcal</div>
              </div>
            </div>

            <div className="space-y-3">
              {slot.items.map((item, idx) => (
                <div
                  key={`${slot.slot}-${item.foodId}-${idx}`}
                  className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {locale === "bn" ? item.name_bn : item.name_en}
                      </div>
                      <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
                        {locale === "bn" ? item.portion_bn : item.portion_en}
                      </div>
                    </div>
                    <div className="text-right text-xs font-bold text-slate-700 dark:text-slate-200">
                      <div>৳{item.cost_bdt}</div>
                      <div className="font-normal text-slate-500">{item.calories} kcal</div>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                    <span>{t.common.protein}: {item.protein_g}g</span>
                    <span>{t.common.carbs}: {item.carbs_g}g</span>
                    <span>{t.common.fat}: {item.fat_g}g</span>
                    <span>{t.common.fiber}: {item.fiber_g}g</span>
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="font-semibold">
                      {locale === "bn" ? "সাশ্রয়ী বিকল্প:" : "Affordable swap:"}
                    </span>{" "}
                    {locale === "bn" ? item.alternatives_bn : item.alternatives_en}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Seasonal Food Recommendations */}
      <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-5 dark:border-teal-900/60 dark:bg-teal-950/20">
        <div className="mb-2 flex items-center gap-2 font-bold text-teal-900 dark:text-teal-200">
          <Leaf className="h-5 w-5 text-teal-600" />
          <span>
            {locale === "bn"
              ? "মৌসুমি খাদ্য ও সাশ্রয়ী পুষ্টি পরামর্শ"
              : "Seasonal Food & Budget Nutrition Tips"}
          </span>
        </div>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-teal-950 dark:text-teal-200">
          {(locale === "bn" ? plan.seasonalTips_bn : plan.seasonalTips_en).map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {locale === "bn"
            ? "* পুষ্টিমান ও বাজারদর BARC/INFS তথ্য ও গড় খুচরা মূল্যের ওপর ভিত্তি করে আনুমানিক হিসাব।"
            : "* Nutritional values and BDT costs are approximate estimates based on INFS/BARC food composition data and typical local retail prices."}
        </p>
      </div>
    </div>
  );
}
