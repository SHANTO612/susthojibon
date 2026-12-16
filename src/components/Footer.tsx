"use client";

import React from "react";
import Link from "next/link";
import { HeartPulse, PhoneCall, ShieldCheck } from "lucide-react";
import { useApp } from "./AppProvider";

export function Footer() {
  const { locale, t } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* Emergency Medical Banner */}
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-rose-900/60 dark:bg-rose-950/30">
          <div className="flex items-start gap-3">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-rose-900 dark:text-rose-200">{t.safety.emergencyTitle}</p>
              <p className="text-rose-800 dark:text-rose-300">{t.safety.emergencyBody}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">{t.brandName}</div>
                <div className="text-xs text-teal-700 dark:text-teal-400">{t.tagline}</div>
              </div>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {locale === "bn"
                ? "বাংলাদেশের মধ্যবিত্ত পরিবার, শিক্ষার্থী ও কর্মজীবীদের জন্য সাশ্রয়ী পুষ্টি, হৃদরোগ সচেতনতা এবং যাচাইকৃত বৈশ্বিক স্বাস্থ্য সংবাদের নির্ভরযোগ্য প্ল্যাটফর্ম।"
                : "An accessible, evidence-based health news, affordable diet planning, and cardiovascular education platform built for families in Bangladesh."}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
              {locale === "bn" ? "মূল সেবাসমূহ" : "Core Tools"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/news" className="hover:text-emerald-600">{t.nav.news}</Link></li>
              <li><Link href="/diet-planner" className="hover:text-emerald-600">{t.nav.dietPlanner}</Link></li>
              <li><Link href="/food-database" className="hover:text-emerald-600">{t.nav.foodDb}</Link></li>
              <li><Link href="/assistant" className="hover:text-emerald-600">{t.nav.assistant}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
              {locale === "bn" ? "হৃদ্‌রোগ ও পুষ্টি গাইড" : "Health Guides"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/nutrition" className="hover:text-emerald-600">{t.nav.nutrition}</Link></li>
              <li><Link href="/heart-health" className="hover:text-emerald-600">{t.nav.heartHealth}</Link></li>
              <li><Link href="/blood-pressure-guide" className="hover:text-emerald-600">{t.nav.bpGuide}</Link></li>
              <li><Link href="/cholesterol-guide" className="hover:text-emerald-600">{t.nav.cholesterolGuide}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
              {locale === "bn" ? "নীতিমালা ও স্বচ্ছতা" : "Trust & Governance"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-emerald-600">{t.nav.about}</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-emerald-600">{t.nav.privacy}</Link></li>
              <li><Link href="/medical-disclaimer" className="hover:text-emerald-600">{t.nav.disclaimer}</Link></li>
            </ul>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>
                {locale === "bn"
                  ? "তথ্যসূত্র: WHO, NIH, CDC, NHS, FAO, BARC"
                  : "Sources: WHO, NIH, CDC, NHS, FAO, BARC"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} SusthoJibon (সুস্থ জীবন) •{" "}
          {locale === "bn"
            ? "কেবল শিক্ষামূলক তথ্য — চিকিৎসার বিকল্প নয়।"
            : "Educational information only — not a substitute for professional medical care."}
        </div>
      </div>
    </footer>
  );
}
