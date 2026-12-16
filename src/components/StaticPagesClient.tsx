"use client";

import React from "react";
import { ShieldCheck, Lock, AlertTriangle, PhoneCall } from "lucide-react";
import { useApp } from "./AppProvider";
import { PageHeader } from "./PageHeader";

export function AboutPageClient() {
  const { locale } = useApp();
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <PageHeader
        badgeBn="আমাদের লক্ষ্য"
        badgeEn="Our Mission"
        titleBn="সুস্থ জীবন (SusthoJibon) সম্পর্কে"
        titleEn="About SusthoJibon (সুস্থ জীবন)"
        subtitleBn="বাংলাদেশের মধ্যবিত্ত পরিবার, শিক্ষার্থী ও তরুণ কর্মজীবীদের জন্য সাধ্যের মধ্যে প্রমাণভিত্তিক স্বাস্থ্য ও পুষ্টি তথ্য পৌঁছে দেওয়ার একটি জনকল্যাণমূলক ডিজিটাল উদ্যোগ।"
        subtitleEn="Making trustworthy, evidence-based nutrition and cardiovascular health education practical and affordable for middle-class families, students, and young professionals in Bangladesh."
      />
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <span>{locale === "bn" ? "আমাদের তথ্যের মানদণ্ড" : "Editorial & Data Integrity Standards"}</span>
        </div>
        <p>
          {locale === "bn"
            ? "সুস্থ জীবন কোনো অপ্রমাণিত তথ্য বা গুজব প্রকাশ করে না। আমাদের সংবাদ সংগ্রহ ব্যবস্থা প্রতিদিন সকাল ৬:০০টায় (বাংলাদেশ সময়) WHO, CDC, NIH, NHS, Harvard Health ও PubMed-এর মতো নির্ভরযোগ্য আন্তর্জাতিক উৎস থেকে বৈধ RSS ও পাবলিক API-এর মাধ্যমে তথ্য সংগ্রহ করে। প্রতিটি সংবাদের সাথে মূল উৎসের লিংক ও প্রকাশের তারিখ যুক্ত থাকে।"
            : "SusthoJibon never fabricates medical findings or miracle cures. Our automated aggregator syncs daily at 6:00 AM Asia/Dhaka using official RSS feeds and public APIs from WHO, CDC, NIH, NHS, Harvard Health, and PubMed, always preserving original source links and clearly distinguishing research findings from clinical guidelines."}
        </p>
        <p>
          {locale === "bn"
            ? "আমাদের ডায়েট প্ল্যানারে ভাত, রুটি, মসুর ডাল, তেলাপিয়া, রুই, মলা-কাঁচকি মাছ, ডিম, শাকসবজি, পেয়ারা, কলা ও বাদামের মতো স্থানীয় সাশ্রয়ী খাবারকে অগ্রাধিকার দেওয়া হয়—যেন সুস্থ থাকা কখনোই বিলাসিতা না হয়ে ওঠে।"
            : "Our diet planner prioritizes everyday Bangladeshi staples—controlled rice, whole wheat roti, lentils, local fish, eggs, greens, seasonal fruits, and peanuts—so healthy eating fits a realistic household budget."}
        </p>
      </div>
    </div>
  );
}

export function PrivacyPageClient() {
  const { locale } = useApp();
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <PageHeader
        badgeBn="তথ্য সুরক্ষা"
        badgeEn="Data Protection"
        titleBn="গোপনীয়তা নীতি (Privacy Policy)"
        titleEn="Privacy Policy"
        subtitleBn="আপনার ব্যক্তিগত তথ্য, প্রোফাইল ও প্রশ্নাবলি কীভাবে সুরক্ষিত রাখা হয় তার স্বচ্ছ বিবরণ।"
        subtitleEn="How SusthoJibon handles optional profile preferences, chat messages, and browser storage."
      />
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <Lock className="h-5 w-5 text-emerald-600" />
          <span>{locale === "bn" ? "ন্যূনতম তথ্য সংগ্রহ" : "Minimal Data Collection"}</span>
        </div>
        <p>
          {locale === "bn"
            ? "সুস্থ জীবন ব্যবহারের জন্য কোনো নাম, ফোন নম্বর, জাতীয় পরিচয়পত্র বা পেমেন্ট কার্ডের প্রয়োজন নেই। আপনি ঐচ্ছিকভাবে ডায়েট প্ল্যানারের জন্য যে বয়স, উচ্চতা, ওজন বা খাদ্য-পছন্দ দেন, তা কেবল আপনার ব্রাউজারের বেনামি সেশন আইডির অধীনে ডায়েট তালিকা তৈরি ও সংরক্ষণের জন্য ব্যবহৃত হয়।"
            : "SusthoJibon does not require registration, phone numbers, email addresses, or payment details. Optional profile inputs (age, height, weight, budget, allergies) are stored under an anonymous browser-generated session ID solely to generate and remember your diet plan and checklist."}
        </p>
        <p>
          {locale === "bn"
            ? "আমরা কখনোই আপনার স্বাস্থ্য সংক্রান্ত তথ্য কোনো তৃতীয় পক্ষের বিজ্ঞাপনদাতার কাছে বিক্রি বা শেয়ার করি না। AI সহায়কে সংবেদনশীল ব্যক্তিগত পরিচয় (যেমন পূর্ণ নাম বা ঠিকানা) না লেখার পরামর্শ দেওয়া হচ্ছে।"
            : "We never sell or share user health preferences with third-party advertisers. Please avoid entering personally identifiable information into AI chat queries."}
        </p>
      </div>
    </div>
  );
}

export function DisclaimerPageClient() {
  const { locale } = useApp();
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <PageHeader
        badgeBn="অত্যন্ত গুরুত্বপূর্ণ"
        badgeEn="Essential Safety Notice"
        titleBn="মেডিকেল ডিসক্লেইমার (Medical Disclaimer)"
        titleEn="Medical Disclaimer & Safety Policy"
        subtitleBn="সুস্থ জীবন একটি শিক্ষামূলক পুষ্টি ও স্বাস্থ্য-তথ্য প্ল্যাটফর্ম; এটি কোনো হাসপাতাল বা নিবন্ধিত চিকিৎসকের বিকল্প নয়।"
        subtitleEn="SusthoJibon is an educational health and nutrition platform—not a medical clinic, diagnostic tool, or substitute for a licensed physician."
      />

      <div className="rounded-2xl border border-rose-300 bg-rose-50 p-6 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
        <div className="flex items-start gap-3">
          <PhoneCall className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
          <div>
            <h2 className="text-base font-bold">
              {locale === "bn"
                ? "জরুরি চিকিৎসা সতর্কতা (বাংলাদেশ ৯৯৯)"
                : "Emergency Medical Warning (Bangladesh 999)"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed">
              {locale === "bn"
                ? "হঠাৎ বুকে তীব্র ব্যথা বা চাপ অনুভব করলে, শ্বাসকষ্ট হলে, মুখ বা শরীরের এক পাশ অবশ হয়ে গেলে, কথা জড়িয়ে গেলে বা অজ্ঞান হয়ে গেলে এই ওয়েবসাইটে সময় নষ্ট না করে দ্রুত নিকটস্থ হাসপাতালের জরুরি বিভাগে যান অথবা ৯৯৯-এ কল করুন।"
                : "If you experience chest pain/pressure, severe shortness of breath, sudden weakness or numbness on one side, slurred speech, or fainting, seek emergency hospital care immediately or call 999."}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
          <span>{locale === "bn" ? "নিরাপত্তা নীতিমালা" : "Strict Clinical Boundaries"}</span>
        </div>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            {locale === "bn"
              ? "কোনো খাবার, ভেষজ বা প্রাকৃতিক উপায় উচ্চ রক্তচাপ, উচ্চ কোলেস্টেরল বা ডায়াবেটিস 'নিরাময়' (cure) করে না।"
              : "No food, spice, or natural remedy cures hypertension, hyperlipidemia, or diabetes."}
          </li>
          <li>
            {locale === "bn"
              ? "স্বাস্থ্যকর খাদ্যাভ্যাস ও হাঁটাচলা শুরু করার পরও চিকিৎসকের পরামর্শ ছাড়া কখনোই নির্ধারিত ওষুধ বন্ধ বা ডোজ পরিবর্তন করবেন না।"
              : "Never discontinue or modify prescribed medications without explicit guidance from your physician, even if lifestyle habits improve."}
          </li>
          <li>
            {locale === "bn"
              ? "ডায়েট প্ল্যানার ও ক্যালোরি হিসাব কেবল আনুমানিক শিক্ষামূলক ধারণা দেয়; গর্ভবতী মা, কিডনি রোগী বা জটিল অসুস্থ ব্যক্তিদের অবশ্যই নিবন্ধিত পুষ্টিবিদ ও ডাক্তারের তত্ত্বাবধানে খাদ্যতালিকা নির্ধারণ করা উচিত।"
              : "Calorie, nutrient, and BDT cost outputs are estimates. Pregnant individuals, kidney patients, and anyone with complex medical conditions require individualized clinical supervision."}
          </li>
        </ul>
      </div>
    </div>
  );
}
