import React from "react";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { FoodItem } from "@/lib/data/foods";
import { generateBangladeshiDietPlan } from "@/lib/diet-engine";
import { DietPlannerWidget } from "@/components/DietPlannerWidget";
import { PageHeader } from "@/components/PageHeader";
import { MedicalDisclaimerBanner } from "@/components/MedicalDisclaimerBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Daily Affordable Diet Planner | দৈনিক ডায়েট প্ল্যানার",
};

export default async function DietPlannerPage() {
  const db = await getDb();
  await ensureSeeded(db);
  const foods = await db.all<FoodItem>("SELECT * FROM foods");
  const initialPlan = generateBangladeshiDietPlan(150, "balanced", undefined, foods);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <PageHeader
        badgeBn="৳১০০ – ৳৩০০ বাজেট প্ল্যানার"
        badgeEn="৳100 – ৳300 Daily Budget"
        titleBn="বাংলাদেশি দৈনিক সাশ্রয়ী ডায়েট প্ল্যানার"
        titleEn="Bangladesh Daily Affordable Diet Planner"
        subtitleBn="মধ্যবিত্ত পরিবারের নাগালের মধ্যে থাকা ভাত, রুটি, ডাল, মাছ, ডিম, শাকসবজি ও মৌসুমি ফল দিয়ে তৈরি ৫ বেলার সুষম খাদ্য তালিকা।"
        subtitleEn="Build a 5-meal daily plan using affordable, locally available Bangladeshi foods with calories, macros, BDT cost estimates, and optional personal profile calibration."
      />
      <DietPlannerWidget initialPlan={initialPlan} />
      <MedicalDisclaimerBanner />
    </div>
  );
}
