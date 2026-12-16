"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { useApp } from "./AppProvider";
import { PageHeader } from "./PageHeader";
import { MedicalDisclaimerBanner } from "./MedicalDisclaimerBanner";

export function CholesterolGuideClient() {
  const { locale } = useApp();

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <PageHeader
        badgeBn="LDL • HDL • Triglycerides"
        badgeEn="LDL • HDL • Triglycerides"
        titleBn="রক্তের কোলেস্টেরল ও ট্রাইগ্লিসারাইড নিয়ন্ত্রণ গাইড"
        titleEn="Cholesterol & Triglycerides Guide for Bangladesh"
        subtitleBn="দ্রবণীয় আঁশ (Soluble Fiber), দেশি মাছের স্বাস্থ্যকর চর্বি ও পরিমিত ভোজ্যতেল ব্যবহারের মাধ্যমে লিপিড প্রোফাইল উন্নত রাখার বাস্তবসম্মত নির্দেশনা।"
        subtitleEn="Evidence-based nutrition principles highlighting soluble fiber, local fish, and healthy fat swaps to help manage LDL, HDL, and triglycerides alongside medical follow-up."
      />

      <MedicalDisclaimerBanner showEmergency />

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold text-rose-700 dark:text-rose-400">
            {locale === "bn" ? "উচ্চ এলডিএল (LDL) কমাতে" : "Managing High LDL"}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {locale === "bn"
              ? "প্রতিদিন দ্রবণীয় আঁশযুক্ত খাবার (ঢেঁড়স, বেগুন, মসুর ডাল, পেয়ারা, ওটস, ইসবগুল) খান এবং ডুবো তেলে ভাজা খাবার, ডালডা ও চর্বিযুক্ত লাল মাংস কমান।"
              : "Eat viscous soluble fiber daily (okra, eggplant, lentils, guava, oats, psyllium) and limit deep-fried snacks, dalda/trans fats, and fatty red meats."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold text-emerald-700 dark:text-emerald-400">
            {locale === "bn" ? "কম এইচডিএল (HDL) বাড়াতে" : "Supporting Low HDL"}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {locale === "bn"
              ? "সপ্তাহে কমপক্ষে ১৫০ মিনিট দ্রুত হাঁটা, ধূমপান ত্যাগ করা এবং ভাজা চিনাবাদাম, সরিষার তেল ও ছোট মাছ থেকে অসম্পৃক্ত চর্বি গ্রহণ করা উপকারী।"
              : "Regular brisk walking (150+ min/week), avoiding tobacco, and choosing unsaturated fats from peanuts, mustard oil, and small fish support HDL levels."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold text-teal-700 dark:text-teal-400">
            {locale === "bn" ? "উচ্চ ট্রাইগ্লিসারাইড কমাতে" : "Lowering High Triglycerides"}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {locale === "bn"
              ? "চায়ে বাড়তি চিনি, কোমল পানীয়, মিষ্টি ও অতিরিক্ত সাদা ভাত কমান। এর বদলে পরিমিত ভাত বা লাল আটার রুটি এবং মলা/রুই/তেলাপিয়া মাছ রাখুন।"
              : "Cut added sugars, sweetened tea, bakery sweets, and oversized white rice portions. Favor controlled whole grains and omega-3 containing local fish."}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/20">
        <div className="mb-3 flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <span>
            {locale === "bn"
              ? "বাংলাদেশি রান্নাঘরের ৪টি কার্যকর নিয়ম"
              : "4 Practical Kitchen Rules for Lipid Health"}
          </span>
        </div>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
          {[
            {
              bn: "একই তেল বারবার গরম করে ভাজা (যেমন রাস্তার শিঙাড়া/জিলাপি) সম্পূর্ণ এড়িয়ে চলুন।",
              en: "Never reuse cooking oil repeatedly at high heat; skip deep-fried street snacks.",
            },
            {
              bn: "ভোজ্যতেল দিনে জনপ্রতি ৩-৪ চা চামচে সীমাবদ্ধ রাখুন (খাঁটি সরিষা বা রাইস ব্র্যান তেল)।",
              en: "Measure cooking oil to 3–4 teaspoons per person per day.",
            },
            {
              bn: "রুই, তেলাপিয়া ও মলা মাছ ভাজা না করে কম তেলে ঝোল বা ভাপা রান্না করুন।",
              en: "Cook fish as light curry or steamed instead of deep-frying in oil.",
            },
            {
              bn: "রক্তে কোলেস্টেরলের ওষুধ চললে চিকিৎসকের পরামর্শ ছাড়া কখনোই বন্ধ করবেন না।",
              en: "If prescribed lipid-lowering medication (like statins), never stop without medical advice.",
            },
          ].map((rule, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{locale === "bn" ? rule.bn : rule.en}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/food-database"
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
        >
          <span>
            {locale === "bn"
              ? "কোলেস্টেরল-বান্ধব বাংলাদেশি খাবারের তালিকা দেখুন"
              : "Explore Cholesterol-Friendly Bangladeshi Foods"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
