"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Ban,
  ArrowLeftRight,
  CalendarDays,
  HeartPulse,
  Moon,
  Footprints,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { PageHeader } from "./PageHeader";
import { MedicalDisclaimerBanner } from "./MedicalDisclaimerBanner";
import { HeartChecklistClient } from "./HeartChecklistClient";
import {
  FOODS_TO_EAT_MORE,
  FOODS_TO_LIMIT,
  BD_FOOD_ALTERNATIVES,
  WEEKLY_HEART_MEAL_PLAN,
} from "@/lib/data/heart-health";

export function HeartHealthClient() {
  const { locale } = useApp();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8">
      <PageHeader
        badgeBn="DASH ও হৃদবান্ধব বাংলাদেশি খাদ্যাভ্যাস"
        badgeEn="DASH & Heart-Healthy BD Living"
        titleBn="হৃদ্‌রোগ সুরক্ষা: উচ্চ রক্তচাপ ও কোলেস্টেরল ব্যবস্থাপনা"
        titleEn="Heart Health: Evidence-Based BP & Cholesterol Guidance"
        subtitleBn="উচ্চ রক্তচাপ, এলডিএল কোলেস্টেরল, কম এইচডিএল, ট্রাইগ্লিসারাইড ও ওজন ব্যবস্থাপনার জন্য প্রমাণভিত্তিক, সাশ্রয়ী বাংলাদেশি খাদ্য ও জীবনযাপন নির্দেশিকা।"
        subtitleEn="Adapted from DASH and Mediterranean dietary principles using affordable Bangladeshi foods to support blood pressure, LDL/HDL cholesterol, triglycerides, and weight management."
      />

      {/* Quick Sub-Guide Links */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/blood-pressure-guide"
          className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 transition hover:border-emerald-400 dark:border-emerald-900/60 dark:bg-emerald-950/30"
        >
          <div>
            <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
              DASH / Low Sodium
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {locale === "bn" ? "বিস্তারিত উচ্চ রক্তচাপ গাইড →" : "Dedicated Blood Pressure Guide →"}
            </div>
          </div>
          <HeartPulse className="h-8 w-8 text-emerald-600" />
        </Link>

        <Link
          href="/cholesterol-guide"
          className="flex items-center justify-between rounded-2xl border border-teal-200 bg-teal-50/70 p-5 transition hover:border-teal-400 dark:border-teal-900/60 dark:bg-teal-950/30"
        >
          <div>
            <div className="text-xs font-bold uppercase text-teal-700 dark:text-teal-400">
              LDL • HDL • Triglycerides
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {locale === "bn" ? "বিস্তারিত কোলেস্টেরল গাইড →" : "Dedicated Cholesterol Guide →"}
            </div>
          </div>
          <HeartPulse className="h-8 w-8 text-teal-600" />
        </Link>
      </div>

      {/* Prominent Medical Safety + Emergency Warning */}
      <MedicalDisclaimerBanner showEmergency />

      {/* 1. Foods to Eat More Often */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-6 w-6 text-emerald-600" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {locale === "bn" ? "১. যে খাবারগুলো বেশি খাবেন" : "1. Foods to Eat More Often"}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FOODS_TO_EAT_MORE.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-bold text-slate-900 dark:text-white">
                {locale === "bn" ? f.name_bn : f.name_en}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {locale === "bn" ? f.benefit_bn : f.benefit_en}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-semibold text-emerald-700 dark:border-slate-800 dark:text-emerald-400">
                <span>{locale === "bn" ? f.portion_bn : f.portion_en}</span>
                <span>{locale === "bn" ? f.cost_note_bn : f.cost_note_en}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Foods to Limit */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Ban className="h-6 w-6 text-rose-600" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {locale === "bn" ? "২. যে খাবারগুলো সীমিত রাখবেন" : "2. Foods to Limit"}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {FOODS_TO_LIMIT.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5 dark:border-rose-900/50 dark:bg-rose-950/20"
            >
              <h3 className="font-bold text-rose-950 dark:text-rose-200">
                {locale === "bn" ? item.name_bn : item.name_en}
              </h3>
              <p className="mt-1.5 text-sm text-rose-900/80 dark:text-rose-300">
                {locale === "bn" ? item.reason_bn : item.reason_en}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Affordable Bangladeshi Food Alternatives */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="h-6 w-6 text-teal-600" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {locale === "bn"
              ? "৩. সাশ্রয়ী বাংলাদেশি বিকল্প খাবার"
              : "3. Affordable Bangladeshi Food Alternatives"}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {BD_FOOD_ALTERNATIVES.map((alt, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-xs font-semibold text-slate-500 line-through">
                {locale === "bn" ? alt.expensive_or_unhealthy_bn : alt.expensive_or_unhealthy_en}
              </div>
              <div className="mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                ✓ {locale === "bn" ? alt.affordable_bd_bn : alt.affordable_bd_en}
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {locale === "bn" ? alt.why_bn : alt.why_en}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Physical Activity, Sleep & Stress + 4. Daily Lifestyle Checklist */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Footprints className="h-5 w-5 text-emerald-600" />
              <span>
                {locale === "bn" ? "নিরাপদ শারীরিক ব্যায়াম নির্দেশনা" : "Safe Physical Activity Guidance"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {locale === "bn"
                ? "WHO অনুযায়ী সপ্তাহে অন্তত ১৫০ মিনিট মাঝারি গতিতে হাঁটা (যেমন দিনে ৩০ মিনিট, সপ্তাহে ৫ দিন) হৃদযন্ত্র ও রক্তচাপের জন্য উপকারী। আগে থেকে হৃদরোগ, অনিয়ন্ত্রিত উচ্চ রক্তচাপ বা মাথা ঘোরা থাকলে ব্যায়াম শুরুর আগে চিকিৎসকের পরামর্শ নিন।"
                : "WHO recommends at least 150 minutes of moderate movement per week (e.g., 30 minutes of brisk walking 5 days/week). If you have known heart disease, chest discomfort, or uncontrolled hypertension, consult your physician before starting exercise."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Moon className="h-5 w-5 text-teal-600" />
              <span>
                {locale === "bn" ? "ঘুম ও মানসিক চাপ নিয়ন্ত্রণ" : "Sleep & Stress Management"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {locale === "bn"
                ? "প্রতিদিন ৭-৮ ঘণ্টা নিয়মিত ঘুম, রাতের খাবারের পর মোবাইল স্ক্রিন কমানো এবং দিনে ৫-১০ মিনিট ধীরে গভীর শ্বাস নেওয়ার অভ্যাস মানসিক চাপ ও রক্তচাপের ওঠানামা কমাতে সহায়তা করে।"
                : "Aim for 7–8 hours of regular sleep, limit late-night screen time, and practice 5–10 minutes of slow deep breathing to support healthy blood pressure regulation."}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <HeartChecklistClient />
        </div>
      </section>

      {/* 5. Weekly Heart-Healthy Meal Plan */}
      <section id="weekly-plan" className="space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-6 w-6 text-emerald-600" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {locale === "bn"
              ? "৫. সাপ্তাহিক হৃদবান্ধব বাংলাদেশি খাদ্য তালিকা"
              : "5. Weekly Heart-Healthy Bangladeshi Meal Plan"}
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">{locale === "bn" ? "দিন" : "Day"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "সকালের নাশতা" : "Breakfast"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "দুপুরের খাবার" : "Lunch"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "বিকেলের নাশতা" : "Snack"}</th>
                <th className="px-4 py-3">{locale === "bn" ? "রাতের খাবার" : "Dinner"}</th>
                <th className="px-4 py-3 text-right">{locale === "bn" ? "আনুমানিক খরচ" : "Est. Cost"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {WEEKLY_HEART_MEAL_PLAN.map((row, idx) => (
                <tr key={idx} className="hover:bg-emerald-50/30 dark:hover:bg-slate-800/40">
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
