"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UI_TEXT, type Locale } from "@/lib/i18n/translations";

interface AppContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  sessionId: string;
  profileId: string;
  t: (typeof UI_TEXT)["bn"] | (typeof UI_TEXT)["en"];
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("bn");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [sessionId, setSessionId] = useState<string>("sj-default-session");
  const [profileId, setProfileId] = useState<string>("sj-default-profile");

  useEffect(() => {
    const savedLocale = localStorage.getItem("sj_locale");
    if (savedLocale === "bn" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }

    const savedTheme = localStorage.getItem("sj_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }

    let sid = localStorage.getItem("sj_session_id");
    if (!sid) {
      sid = `sj-sess-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      localStorage.setItem("sj_session_id", sid);
    }
    setSessionId(sid);

    let pid = localStorage.getItem("sj_profile_id");
    if (!pid) {
      pid = `sj-prof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      localStorage.setItem("sj_profile_id", pid);
    }
    setProfileId(pid);
  }, []);

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    localStorage.setItem("sj_locale", loc);
    document.documentElement.lang = loc === "bn" ? "bn" : "en";
  };

  const toggleLocale = () => {
    setLocale(locale === "bn" ? "en" : "bn");
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("sj_theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        theme,
        toggleTheme,
        sessionId,
        profileId,
        t: UI_TEXT[locale],
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
