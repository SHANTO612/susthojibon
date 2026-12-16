"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, PhoneCall } from "lucide-react";
import { useApp } from "./AppProvider";

export function MedicalDisclaimerBanner({ showEmergency = false }: { showEmergency?: boolean }) {
  const { locale, t } = useApp();

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="font-bold">{t.safety.title}</p>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm">{t.safety.body}</p>
            <Link
              href="/medical-disclaimer"
              className="mt-1.5 inline-block text-xs font-semibold underline hover:text-amber-700 dark:hover:text-amber-100"
            >
              {locale === "bn" ? "সম্পূর্ণ মেডিকেল ডিসক্লেইমার পড়ুন →" : "Read full medical disclaimer →"}
            </Link>
          </div>
        </div>
      </div>

      {showEmergency && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          <div className="flex items-start gap-3">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <div>
              <p className="font-bold">{t.safety.emergencyTitle}</p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">{t.safety.emergencyBody}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
