"use client";

import React from "react";
import { useApp } from "@/components/AppProvider";

export function PageHeader({
  titleBn,
  titleEn,
  subtitleBn,
  subtitleEn,
  badgeBn,
  badgeEn,
}: {
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  badgeBn?: string;
  badgeEn?: string;
}) {
  const { locale } = useApp();

  return (
    <div className="rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/70 p-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30">
      {(badgeBn || badgeEn) && (
        <span className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          {locale === "bn" ? badgeBn : badgeEn}
        </span>
      )}
      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
        {locale === "bn" ? titleBn : titleEn}
      </h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        {locale === "bn" ? subtitleBn : subtitleEn}
      </p>
    </div>
  );
}
