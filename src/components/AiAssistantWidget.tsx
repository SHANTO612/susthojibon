"use client";

import React, { useEffect, useState } from "react";
import { Send, Bot, User, ExternalLink, Sparkles, Loader2, ShieldAlert } from "lucide-react";
import { useApp } from "./AppProvider";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: string | null;
  references?: Array<{ title: string; url: string }>;
}

const SAMPLE_QUESTIONS = [
  { bn: "ভাত খেলে কি ওজন বাড়ে?", en: "Does eating rice cause weight gain?" },
  { bn: "কম খরচে কোলেস্টেরল কমানোর জন্য কী খাব?", en: "What affordable foods help manage cholesterol?" },
  { bn: "সকালে নাশতায় কী খাওয়া ভালো?", en: "What is a healthy Bangladeshi breakfast?" },
  { bn: "প্রতিদিন কতটুকু লবণ খাওয়া উচিত?", en: "How much salt should I eat daily?" },
  { bn: "বাংলাদেশে সহজে পাওয়া যায় এমন ফাইবারযুক্ত খাবার কী কী?", en: "What high-fiber foods are easy to find in Bangladesh?" },
];

export function AiAssistantWidget({ compact = false }: { compact?: boolean }) {
  const { locale, sessionId } = useApp();
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sessionId || compact) return;
    fetch(`/api/assistant?sessionId=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json() as Promise<{ messages?: ChatMsg[] }>)
      .then((data) => {
        if (Array.isArray(data.messages) && data.messages.length > 0) {
          setMessages(data.messages);
        }
      })
      .catch(() => {});
  }, [sessionId, compact]);

  const sendMessage = async (textToSend?: string) => {
    const q = (textToSend ?? input).trim();
    if (!q || loading) return;

    const tempUser: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: q,
    };
    setMessages((prev) => [...prev, tempUser]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          message: q,
          language: /[\u0980-\u09FF]/.test(q) ? "bn" : locale,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        provider?: string;
        references?: Array<{ title: string; url: string }>;
        error?: string;
      };

      const botMsg: ChatMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          data.reply ||
          data.error ||
          (locale === "bn"
            ? "দুঃখিত, এই মুহূর্তে উত্তর দিতে পারছি না।"
            : "Sorry, unable to respond right now."),
        provider: data.provider,
        references: data.references,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            locale === "bn"
              ? "নেটওয়ার্ক সমস্যার কারণে উত্তর আনা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
              : "Network error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3.5 text-white dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <Bot className="h-5 w-5" />
          <div>
            <h3 className="text-sm font-bold">
              {locale === "bn"
                ? "সুস্থ জীবন AI পুষ্টি ও স্বাস্থ্য সহায়ক"
                : "SusthoJibon AI Nutrition Assistant"}
            </h3>
            <p className="text-[11px] text-emerald-100">
              {locale === "bn"
                ? "বাংলা ও ইংরেজি — প্রমাণভিত্তিক, সাশ্রয়ী বাংলাদেশি পরামর্শ"
                : "Bilingual — Evidence-based, budget-friendly Bangladeshi nutrition"}
            </p>
          </div>
        </div>
        <Sparkles className="h-4 w-4 text-emerald-100" />
      </div>

      {/* Quick Prompt Chips */}
      <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/40">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {locale === "bn" ? "জনপ্রিয় প্রশ্ন (ক্লিক করুন):" : "Quick Questions:"}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_QUESTIONS.map((item, i) => {
            const label = locale === "bn" ? item.bn : item.en;
            return (
              <button
                key={i}
                type="button"
                onClick={() => sendMessage(label)}
                className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-medium text-emerald-800 transition hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-emerald-300 dark:hover:bg-slate-700"
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages Area */}
      <div
        className={`space-y-4 overflow-y-auto p-4 ${
          compact ? "max-h-72" : "min-h-[300px] max-h-[460px]"
        }`}
      >
        {messages.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            {locale === "bn"
              ? "উপরের যেকোনো প্রশ্নে ক্লিক করুন অথবা বাংলা বা ইংরেজিতে আপনার পুষ্টি সংক্রান্ত প্রশ্ন লিখুন।"
              : "Click any question above or ask your nutrition question in Bengali or English."}
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                }`}
              >
                <div className="whitespace-pre-line">{m.content}</div>
                {m.references && m.references.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2 border-t border-slate-200/70 pt-2 text-[11px] dark:border-slate-700">
                    {m.references.map((ref, idx) => (
                      <a
                        key={idx}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-400"
                      >
                        <span>{ref.title}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {m.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
            <span>{locale === "bn" ? "উত্তর প্রস্তুত করা হচ্ছে..." : "Preparing response..."}</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="border-t border-slate-100 p-3 dark:border-slate-800"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              locale === "bn"
                ? "যেমন: ডায়াবেটিস ও রক্তচাপের জন্য কোন মাছ ভালো?"
                : "Ask a nutrition question in Bangla or English..."
            }
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">{locale === "bn" ? "পাঠান" : "Send"}</span>
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0" />
          <span>
            {locale === "bn"
              ? "এই AI সহায়ক রোগ নির্ণয় বা ওষুধের প্রেসক্রিপশন দেয় না। জরুরি বা ব্যক্তিগত চিকিৎসার জন্য চিকিৎসকের পরামর্শ নিন।"
              : "This assistant does not diagnose diseases or prescribe medication. Always consult a physician for clinical care."}
          </span>
        </p>
      </form>
    </div>
  );
}
