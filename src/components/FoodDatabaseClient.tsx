"use client";

import React, { useState } from "react";
import { Search, Heart, ShieldCheck } from "lucide-react";
import { useApp } from "./AppProvider";
import { PageHeader } from "./PageHeader";
import type { FoodItem } from "@/lib/data/foods";

const FOOD_CATEGORIES = [
  { key: "all", bn: "সব খাবার", en: "All Foods" },
  { key: "rice_grains", bn: "চাল ও শস্য", en: "Rice & Grains" },
  { key: "lentils", bn: "ডাল ও বীজ", en: "Lentils & Pulses" },
  { key: "protein_fish", bn: "মাছ", en: "Fish" },
  { key: "protein_egg_meat", bn: "ডিম ও মাংস", en: "Egg & Poultry" },
  { key: "vegetables", bn: "সবজি", en: "Vegetables" },
  { key: "leafy_greens", bn: "শাক", en: "Leafy Greens" },
  { key: "fruits", bn: "মৌসুমি ফল", en: "Fruits" },
  { key: "dairy", bn: "দই ও দুধ", en: "Dairy" },
  { key: "nuts_seeds", bn: "বাদাম ও ফাইবার", en: "Nuts, Seeds & Fiber" },
  { key: "oils_condiments", bn: "স্বাস্থ্যকর তেল", en: "Healthy Oils" },
];

export function FoodDatabaseClient({ initialFoods }: { initialFoods: FoodItem[] }) {
  const { locale, t } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [season, setSeason] = useState("all");
  const [bpOnly, setBpOnly] = useState(false);

  const filtered = initialFoods.filter((f) => {
    if (category !== "all" && f.category !== category) return false;
    if (season !== "all" && f.seasonality !== season) return false;
    if (bpOnly && f.bp_friendly !== 1) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        f.name_bn.toLowerCase().includes(q) ||
        f.name_en.toLowerCase().includes(q) ||
        f.alternatives_bn.toLowerCase().includes(q) ||
        f.alternatives_en.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <PageHeader
        badgeBn="BARC / INFS ও USDA আনুমানিক তথ্য"
        badgeEn="Estimated from BARC / INFS & USDA"
        titleBn="বাংলাদেশি খাদ্য পুষ্টিমান ও বাজারদর ডাটাবেস"
        titleEn="Bangladeshi Food Nutrition & Budget Database"
        subtitleBn="প্রতিদিনের সাধারণ বাংলাদেশি খাবারের আনুমানিক ক্যালোরি, প্রোটিন, শর্করা, চর্বি, ফাইবার, সোডিয়াম, পটাশিয়াম এবং গড় মূল্য (BDT ৳)।"
        subtitleEn="Browse estimated calories, protein, carbs, fat, fiber, sodium, potassium, and average local retail cost in BDT (৳) for everyday Bangladeshi foods."
      />

      {/* Search & Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === "bn"
                  ? "খাবারের নাম খুঁজুন (যেমন: রুই, মসুর ডাল, ঢেঁড়স, পেয়ারা)..."
                  : "Search food (e.g., Rui, Masoor Dal, Okra, Guava)..."
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              aria-label="Filter by season"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">{locale === "bn" ? "সব মৌসুম" : "All Seasons"}</option>
              <option value="year_round">{locale === "bn" ? "সারা বছর" : "Year-round"}</option>
              <option value="winter">{locale === "bn" ? "শীতকালীন" : "Winter"}</option>
              <option value="summer">{locale === "bn" ? "গ্রীষ্মকালীন" : "Summer"}</option>
              <option value="monsoon">{locale === "bn" ? "বর্ষাকালীন" : "Monsoon"}</option>
            </select>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              <input
                type="checkbox"
                checked={bpOnly}
                onChange={(e) => setBpOnly(e.target.checked)}
                className="rounded accent-emerald-600"
              />
              <span>{locale === "bn" ? "রক্তচাপ-বান্ধব খাবার" : "BP-Friendly Only"}</span>
            </label>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {FOOD_CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  category === c.key
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {locale === "bn" ? c.bn : c.en}
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {locale === "bn"
              ? `প্রদর্শিত হচ্ছে ${filtered.length} / ${initialFoods.length}টি খাবার`
              : `Showing ${filtered.length} of ${initialFoods.length} foods`}
          </span>
        </div>
      </div>

      {/* Foods Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((f) => (
          <div
            key={f.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {locale === "bn" ? f.name_bn : f.name_en}
                  </h2>
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    {locale === "bn" ? f.serving_label_bn : f.serving_label_en}
                  </p>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-sm font-extrabold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  ৳{f.estimated_cost_bdt}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs dark:bg-slate-800/60">
                <div>
                  <div className="text-slate-500">{t.common.calories}</div>
                  <div className="font-bold text-slate-900 dark:text-white">{f.calories} kcal</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.common.protein}</div>
                  <div className="font-bold text-slate-900 dark:text-white">{f.protein_g}g</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.common.fiber}</div>
                  <div className="font-bold text-teal-700 dark:text-teal-400">{f.fiber_g}g</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.common.carbs}</div>
                  <div className="font-bold text-slate-900 dark:text-white">{f.carbs_g}g</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.common.fat}</div>
                  <div className="font-bold text-slate-900 dark:text-white">{f.fat_g}g</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.common.sodium}</div>
                  <div className="font-bold text-slate-900 dark:text-white">{f.sodium_mg}mg</div>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">
                  {locale === "bn" ? "বিকল্প:" : "Alternatives:"}
                </span>{" "}
                {locale === "bn" ? f.alternatives_bn : f.alternatives_en}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                <Heart className="h-3.5 w-3.5" />
                {locale === "bn"
                  ? `হৃদ-স্কোর: ${f.heart_healthy_score}/১০`
                  : `Heart Score: ${f.heart_healthy_score}/10`}
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                {locale === "bn" ? `পটাশিয়াম: ${f.potassium_mg}mg` : `K: ${f.potassium_mg}mg`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
