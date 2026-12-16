"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HeartPulse,
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  ChevronDown,
  ShieldAlert,
} from "lucide-react";
import { useApp } from "./AppProvider";

export function Navbar() {
  const { locale, toggleLocale, theme, toggleTheme, t } = useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heartMenuOpen, setHeartMenuOpen] = useState(false);

  const primaryLinks = [
    { href: "/", label: t.nav.home },
    { href: "/news", label: t.nav.news },
    { href: "/diet-planner", label: t.nav.dietPlanner },
    { href: "/nutrition", label: t.nav.nutrition },
    { href: "/food-database", label: t.nav.foodDb },
    { href: "/assistant", label: t.nav.assistant },
  ];

  const heartLinks = [
    { href: "/heart-health", label: t.nav.heartHealth },
    { href: "/blood-pressure-guide", label: t.nav.bpGuide },
    { href: "/cholesterol-guide", label: t.nav.cholesterolGuide },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      {/* Top Editorial Utility Bar */}
      <div className="border-b border-emerald-100 bg-emerald-50/80 px-4 py-1.5 text-xs text-emerald-950 dark:border-slate-800 dark:bg-slate-900 dark:text-emerald-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
            <span className="truncate font-medium">{t.tagline}</span>
            <span className="hidden text-emerald-700/70 sm:inline dark:text-slate-400">
              • Asia/Dhaka (BDT ৳)
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/medical-disclaimer"
              className="hidden items-center gap-1 text-amber-800 hover:underline sm:inline-flex dark:text-amber-300"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              {t.nav.disclaimer}
            </Link>
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Switch language"
              className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-white px-2.5 py-0.5 font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-slate-700 dark:bg-slate-800 dark:text-emerald-300 dark:hover:bg-slate-700"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{locale === "bn" ? "EN" : "বাংলা"}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex items-center justify-center rounded-full border border-emerald-300 bg-white p-1 text-slate-700 transition hover:bg-emerald-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm">
            <HeartPulse className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {t.brandName}
            </div>
            <div className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
              {t.brandSub}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive(item.href)
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Heart Health Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setHeartMenuOpen(true)}
            onMouseLeave={() => setHeartMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setHeartMenuOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                heartLinks.some((h) => isActive(h.href))
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <span>{t.nav.heartHealth}</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {heartMenuOpen && (
              <div className="absolute right-0 mt-1 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                {heartLinks.map((hl) => (
                  <Link
                    key={hl.href}
                    href={hl.href}
                    onClick={() => setHeartMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive(hl.href)
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    {hl.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {[
              ...primaryLinks,
              ...heartLinks,
              { href: "/about", label: t.nav.about },
              { href: "/privacy-policy", label: t.nav.privacy },
              { href: "/medical-disclaimer", label: t.nav.disclaimer },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
