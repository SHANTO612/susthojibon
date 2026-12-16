"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  Newspaper,
  Utensils,
  Sparkles,
  BookOpen,
  CalendarDays,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { DietPlannerWidget } from "./DietPlannerWidget";
import { AiAssistantWidget } from "./AiAssistantWidget";
import { MedicalDisclaimerBanner } from "./MedicalDisclaimerBanner";
import type { NewsArticleRecord } from "@/lib/data/seed-news";
import type { DailyDietPlan } from "@/lib/diet-engine";
import { NUTRITION_GUIDES } from "@/lib/data/guides";
import { FOODS_TO_EAT_MORE, WEEKLY_HEART_MEAL_PLAN } from "@/lib/data/heart-health";

export function HomeClient({
  articles,
  initialDietPlan,
}: {
  articles: NewsArticleRecord[];
  initialDietPlan: DailyDietPlan;
}) {
  const { locale, t } = useApp();

  return (
    <div className="space-y-14 pb-14">
      {/* A. Hero Section */}
      <section className="relative overflow-hidden border-b border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 py-10 sm:py-16 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950/30">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-semibold text-emerald-800 shadow-xs dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              {t.hero.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/diet-planner"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Utensils className="h-4 w-4" />
                <span>{t.hero.ctaDiet}</span>
              </Link>
              <Link
                href="/assistant"
                className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-50 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-300 dark:hover:bg-slate-800"
              >
                <Sparkles className="h-4 w-4" />
                <span>{t.hero.ctaAssistant}</span>
              </Link>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Newspaper className="h-4 w-4" />
                <span>{t.hero.ctaNews}</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 text-xs sm:max-w-lg">
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="font-extrabold text-emerald-700 dark:text-emerald-400">৳100–৳300</div>
                <div className="text-slate-600 dark:text-slate-400">
                  {locale === "bn" ? "দৈনিক সাশ্রয়ী বাজেট" : "Daily BD Budget"}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="font-extrabold text-teal-700 dark:text-teal-400">6:00 AM</div>
                <div className="text-slate-600 dark:text-slate-400">
                  {locale === "bn" ? "প্রতিদিন স্বাস্থ্য সংবাদ" : "Daily Health Sync"}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="font-extrabold text-emerald-700 dark:text-emerald-400">WHO / DASH</div>
                <div className="text-slate-600 dark:text-slate-400">
                  {locale === "bn" ? "প্রমাণভিত্তিক গাইড" : "Evidence-Based"}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <img
                src="/images/hero-meal.jpg"
                alt={
                  locale === "bn"
                    ? "বাংলাদেশি সুষম খাবার: পরিমিত ভাত, মসুর ডাল, মাছ, শাক ও সালাদ"
                    : "Balanced Bangladeshi meal with controlled rice, masoor dal, fish, greens, and salad"
                }
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
              <div className="mt-2 flex items-center justify-between px-2 py-1 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {locale === "bn"
                    ? "সুষম বাংলাদেশি প্লেট (মাছ, ডাল, শাক, পরিমিত ভাত)"
                    : "Balanced BD Plate (Fish, Dal, Greens, Controlled Rice)"}
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  ~৳55 / meal
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Today's Health News */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.sections.todaysNews}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.sections.todaysNewsSub}
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {articles.slice(0, 4).map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="mb-2 flex items-center justify-between text-[11px] font-semibold">
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {article.content_type === "research_finding"
                      ? t.common.researchBadge
                      : article.content_type === "medical_recommendation"
                      ? t.common.recommendationBadge
                      : t.common.publicUpdateBadge}
                  </span>
                </div>
                <h3 className="line-clamp-2 text-base font-bold text-slate-900 dark:text-white">
                  {locale === "bn" ? article.title_bn : article.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {locale === "bn" ? article.summary_bn : article.summary_en}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] dark:border-slate-800">
                <span className="truncate font-semibold text-slate-600 dark:text-slate-400">
                  {article.source_name}
                </span>
                <a
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-bold text-teal-700 hover:underline dark:text-teal-400"
                >
                  <span>{t.common.originalSource}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* C. Today's Affordable Diet Plan */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.sections.todaysDiet}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.sections.todaysDietSub}
            </p>
          </div>
          <Link
            href="/diet-planner"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            <span>
              {locale === "bn" ? "ব্যক্তিগত প্রোফাইলসহ কাস্টমাইজ করুন" : "Customize with Profile"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <DietPlannerWidget initialPlan={initialDietPlan} compact />
      </section>

      {/* D. Heart Health Tips */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/60 p-6 sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/30">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <HeartPulse className="h-4 w-4" />
                <span>DASH & Mediterranean BD</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {t.sections.heartTips}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.sections.heartTipsSub}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/blood-pressure-guide"
                className="rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-xs font-bold text-teal-800 hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-800 dark:text-teal-300"
              >
                {t.nav.bpGuide}
              </Link>
              <Link
                href="/cholesterol-guide"
                className="rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-xs font-bold text-teal-800 hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-800 dark:text-teal-300"
              >
                {t.nav.cholesterolGuide}
              </Link>
              <Link
                href="/heart-health"
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700"
              >
                {t.common.viewAll}
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {FOODS_TO_EAT_MORE.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {locale === "bn" ? item.name_bn : item.name_en}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {locale === "bn" ? item.benefit_bn : item.benefit_en}
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                  <span>{locale === "bn" ? item.portion_bn : item.portion_en}</span>
                  <span>{locale === "bn" ? item.cost_note_bn : item.cost_note_en}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <MedicalDisclaimerBanner />
          </div>
        </div>
      </section>

      {/* E. Popular Nutrition Guides & F. AI Nutrition Assistant */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.sections.popularGuides}
            </h2>
            <Link
              href="/nutrition"
              className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              <span>{t.common.viewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <img
              src="/images/seasonal-produce.jpg"
              alt={
                locale === "bn"
                  ? "বাংলাদেশের সাশ্রয়ী মৌসুমি ফল ও সবজি: পেয়ারা, পেঁপে, কলা, ঢেঁড়স, লাউ"
                  : "Affordable Bangladeshi seasonal fruits and vegetables"
              }
              className="h-44 w-full object-cover"
            />
            <div className="divide-y divide-slate-100 p-4 dark:divide-slate-800">
              {NUTRITION_GUIDES.map((g) => (
                <Link
                  key={g.slug}
                  href={`/nutrition#${g.slug}`}
                  className="flex items-start justify-between gap-3 py-3 transition hover:text-emerald-700 dark:hover:text-emerald-400"
                >
                  <div className="flex items-start gap-2.5">
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {locale === "bn" ? g.title_bn : g.title_en}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                        {locale === "bn" ? g.summary_bn : g.summary_en}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {t.sections.aiAssistant}
              </h2>
            </div>
            <Link
              href="/assistant"
              className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              <span>{locale === "bn" ? "পূর্ণ পেজে খুলুন" : "Full Chat"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <AiAssistantWidget compact />
        </div>
      </section>

      {/* G. Weekly Healthy Meal Plan */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <CalendarDays className="h-4 w-4" />
              <span>7-Day Bangladeshi Menu</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.sections.weeklyPlan}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.sections.weeklyPlanSub}
            </p>
          </div>
          <Link
            href="/heart-health#weekly-plan"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">{locale === "bn" ? "বার" : "Day"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "সকাল" : "Breakfast"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "দুপুর" : "Lunch"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "বিকেল" : "Snack"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "রাত" : "Dinner"}</th>
                <th className="px-4 py-3 text-right">{locale === "bn" ? "খরচ" : "Cost"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {WEEKLY_HEART_MEAL_PLAN.map((row, idx) => (
                <tr key={idx} className="hover:bg-emerald-50/40 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-bold text-emerald-700 dark:text-emerald-400">
                    {locale === "bn" ? row.day_bn : row.day_en}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                    {locale === "bn" ? row.breakfast_bn : row.breakfast_en}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                    {locale === "bn" ? row.lunch_bn : row.lunch_en}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                    {locale === "bn" ? row.snack_bn : row.snack_en}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                    {locale === "bn" ? row.dinner_bn : row.dinner_en}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900 dark:text-white">
                    ~৳{row.est_cost_bdt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
