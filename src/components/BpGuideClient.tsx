"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { useApp } from "./AppProvider";
import { PageHeader } from "./PageHeader";
import { MedicalDisclaimerBanner } from "./MedicalDisclaimerBanner";

export function BpGuideClient() {
  const { locale } = useApp();

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <PageHeader
        badgeBn="WHO ও NHLBI DASH নির্দেশিকা"
        badgeEn="WHO & NHLBI DASH Guidelines"
        titleBn="উচ্চ রক্তচাপ (High Blood Pressure) নিয়ন্ত্রণে জীবনযাপন গাইড"
        titleEn="Blood Pressure Guide: Affordable Bangladeshi Lifestyle Steps"
        subtitleBn="কম লবণ, উচ্চ পটাশিয়ামসমৃদ্ধ শাকসবজি, পরিমিত হাঁটা ও নিয়মিত চিকিৎসা অনুসরণের মাধ্যমে রক্তচাপ ব্যবস্থাপনার বিজ্ঞানসম্মত পথনির্দেশ।"
        subtitleEn="Science-backed steps to reduce sodium, boost potassium with local Bangladeshi foods, stay active, and partner safely with your doctor."
      />

      <MedicalDisclaimerBanner showEmergency />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {locale === "bn" ? "দৈনিক সোডিয়াম ও লবণের সীমা" : "Daily Sodium & Salt Limit"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {locale === "bn"
              ? "WHO অনুযায়ী প্রাপ্তবয়স্কদের প্রতিদিন ২,০০০ মি.গ্রা.-এর কম সোডিয়াম (৫ গ্রাম বা প্রায় ১ চা চামচের কম লবণ) গ্রহণ করা উচিত। বাংলাদেশের রান্নায় অতিরিক্ত পাতিল-লবণ, আচার, চাটনি ও চানাচুর-চিপসে প্রচুর লুকানো লবণ থাকে।"
              : "WHO recommends under 2,000 mg sodium (<5g or <1 tsp total salt) per day. In Bangladeshi households, table salt, pickles (achar), chanachur, and sauces add large hidden sodium."}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                {locale === "bn"
                  ? "খাবার টেবিলে আলগা লবণের বাটি রাখা বন্ধ করুন।"
                  : "Remove extra salt bowls from the dining table."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                {locale === "bn"
                  ? "স্বাদের জন্য লেবু, কাঁচা মরিচ, রসুন ও ধনেপাতা ব্যবহার করুন।"
                  : "Season foods naturally with lemon, garlic, green chili, and coriander."}
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {locale === "bn" ? "সাশ্রয়ী বাংলাদেশি পটাশিয়ামসমৃদ্ধ খাবার" : "Affordable BD Potassium Sources (DASH)"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {locale === "bn"
              ? "পটাশিয়াম শরীরে সোডিয়ামের চাপ কমাতে সাহায্য করে। (দ্রষ্টব্য: কিডনির রোগ থাকলে পটাশিয়ামযুক্ত খাবারের পরিমাণ ডাক্তারের কাছ থেকে জেনে নিন।)"
              : "Potassium helps balance sodium's effect on blood vessels. (Note: If you have kidney disease, check potassium limits with your doctor first.)"}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>
                {locale === "bn"
                  ? "পালং শাক, লাল শাক, মিষ্টি কুমড়া, কাঁচা পেঁপে ও লাউ"
                  : "Spinach, red amaranth, sweet pumpkin, green papaya & bottle gourd"}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>
                {locale === "bn"
                  ? "মসুর ও মুগ ডাল, সাগর কলা, পেয়ারা এবং চিনি ছাড়া টক দই"
                  : "Masoor & moong dal, ripe banana, fresh guava & unsweetened tok doi"}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="space-y-2 text-sm">
            <h3 className="font-bold text-slate-900 dark:text-white">
              {locale === "bn" ? "কখন অবশ্যই চিকিৎসকের পরামর্শ নেবেন?" : "When to Seek Medical Care"}
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              {locale === "bn"
                ? "ডায়েট ও হাঁটাহাঁটি ওষুধের বিকল্প নয়। নিয়মিত রক্তচাপ ১৪০/৯০ মি.মি. পারদ বা তার বেশি থাকলে, অথবা ১৮০/১২০-এর ওপর উঠলে অবিলম্বে চিকিৎসকের শরণাপন্ন হোন। প্রেসার স্বাভাবিক মনে হলেও চিকিৎসকের অনুমতি ছাড়া ওষুধ বন্ধ করবেন না।"
                : "Healthy eating supports medical care but does not cure hypertension. Consult a physician if readings stay at or above 140/90 mmHg, seek urgent care at 180/120+ mmHg, and never stop prescribed medication on your own."}
            </p>
            <Link
              href="/diet-planner"
              className="inline-flex items-center gap-1 pt-1 font-bold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              <span>
                {locale === "bn"
                  ? "কম-লবণের দৈনিক ডায়েট প্ল্যান তৈরি করুন"
                  : "Generate a Low-Salt Bangladeshi Diet Plan"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
