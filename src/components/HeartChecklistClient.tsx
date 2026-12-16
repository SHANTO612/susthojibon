"use client";

import React, { useEffect, useState } from "react";
import { CheckSquare, Square, HeartHandshake } from "lucide-react";
import { useApp } from "./AppProvider";
import { DAILY_HEART_CHECKLIST } from "@/lib/data/heart-health";

export function HeartChecklistClient() {
  const { locale, sessionId } = useApp();
  const [completed, setCompleted] = useState<string[]>([]);
  const [dateDhaka, setDateDhaka] = useState<string>("");

  useEffect(() => {
    if (!sessionId) return;
    fetch(`/api/checklist?sessionId=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json() as Promise<{ completedIds?: string[]; dateDhaka?: string }>)
      .then((data) => {
        if (Array.isArray(data.completedIds)) setCompleted(data.completedIds);
        if (data.dateDhaka) setDateDhaka(data.dateDhaka);
      })
      .catch(() => {});
  }, [sessionId]);

  const toggleItem = async (id: string) => {
    const next = completed.includes(id)
      ? completed.filter((c) => c !== id)
      : [...completed, id];
    setCompleted(next);

    await fetch("/api/checklist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, completedIds: next }),
    }).catch(() => {});
  };

  const progressPct = Math.round((completed.length / DAILY_HEART_CHECKLIST.length) * 100);

  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-emerald-600" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {locale === "bn" ? "দৈনিক হৃদ্‌যন্ত্র সুরক্ষা চেকলিস্ট" : "Daily Lifestyle Checklist"}
          </h3>
        </div>
        <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {dateDhaka ? `${dateDhaka} • ` : ""}
          {completed.length}/{DAILY_HEART_CHECKLIST.length} ({progressPct}%)
        </div>
      </div>

      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="space-y-2.5">
        {DAILY_HEART_CHECKLIST.map((item) => {
          const checked = completed.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                checked
                  ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30"
                  : "border-slate-200 bg-slate-50/60 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800"
              }`}
            >
              {checked ? (
                <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
              )}
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {locale === "bn" ? item.title_bn : item.title_en}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {locale === "bn" ? item.detail_bn : item.detail_en}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
