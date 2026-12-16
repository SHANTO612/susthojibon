"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Utensils } from "lucide-react";
import { useApp } from "./AppProvider";
import { PageHeader } from "./PageHeader";
import { NUTRITION_GUIDES } from "@/lib/data/guides";
import { MedicalDisclaimerBanner } from "./MedicalDisclaimerBanner";

export function NutritionPageClient() {
  const { locale } = useApp();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8">
      <PageHeader
        badgeBn="প্রমাণভিত্তিক পুষ্টি শিক্ষা"
        badgeEn="Evidence-Based Nutrition"
        titleBn="বাংলাদেশি পরিবারের জন্য পুষ্টি ও সুষম খাদ্য নির্দেশিকা"
        titleEn="Nutrition & Balanced Diet Guides for Bangladesh"
        subtitleBn="দামি আমদানি করা খাবার ছাড়াই প্রতিদিনের পরিচিত দেশীয় খাবারে কীভাবে পরিবারকে সুস্থ ও পুষ্টিকর রাখা যায় তার ব্যবহারিক গাইড।"
        subtitleEn="Practical guides to balanced portions, affordable protein, low-salt cooking, and seasonal Bangladeshi produce without costly imported foods."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {NUTRITION_GUIDES.map((g) => (
          <article
            key={g.slug}
            id={g.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                {locale === "bn" ? g.badge_bn : g.badge_en}
              </span>
              <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                {locale === "bn" ? g.title_bn : g.title_en}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {locale === "bn" ? g.summary_bn : g.summary_en}
              </p>
              <ul className="mt-4 space-y-2">
                {(locale === "bn" ? g.points_bn : g.points_en).map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {locale === "bn" ? g.source_bn : g.source_en}
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/30">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {locale === "bn"
              ? "আপনার বাজেট অনুযায়ী দৈনিক মেনু দেখতে চান?"
              : "Want a meal plan tailored to your daily BDT budget?"}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {locale === "bn"
              ? "৳১০০ থেকে ৳৩০০ বাজেটে তাৎক্ষণিক ৫ বেলার তালিকা তৈরি করুন।"
              : "Generate a 5-meal Bangladeshi diet plan from ৳100 to ৳300 per day."}
          </p>
        </div>
        <Link
          href="/diet-planner"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
        >
          <Utensils className="h-4 w-4" />
          <span>{locale === "bn" ? "ডায়েট প্ল্যানার খুলুন" : "Open Diet Planner"}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <MedicalDisclaimerBanner />
    </div>
  );
}
