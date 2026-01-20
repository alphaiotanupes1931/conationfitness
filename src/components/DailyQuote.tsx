import { useEffect, useMemo, useState } from "react";
import gymQuotesData from "./gymQuotes.json";

const QUOTE_STORAGE_KEY = "cf_daily_quote_v4";
const DATE_STORAGE_KEY = "cf_daily_quote_date_v4";

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getMsUntilNextMidnight() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}

function formatCountdown(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

/**
 * Get a deterministic quote index based on the day of the year.
 * This ensures everyone sees the same quote on the same day,
 * and it cycles through all 365 quotes throughout the year.
 */
function getDailyQuoteIndex(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const startOfYear = new Date(year, 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  // Use modulo to cycle through quotes (handles leap years too)
  return dayOfYear % gymQuotesData.quotes.length;
}

function getDailyQuote(dateKey: string) {
  const index = getDailyQuoteIndex(dateKey);
  return gymQuotesData.quotes[index];
}

export const DailyQuote = () => {
  const [quote, setQuote] = useState<string | null>(null);
  const [msLeft, setMsLeft] = useState(getMsUntilNextMidnight());

  const countdownText = useMemo(() => formatCountdown(msLeft), [msLeft]);

  const loadTodayQuote = () => {
    const todayKey = getLocalDateKey();

    // Check cache first
    const savedDate = localStorage.getItem(DATE_STORAGE_KEY);
    const savedQuote = localStorage.getItem(QUOTE_STORAGE_KEY);

    if (savedDate === todayKey && savedQuote) {
      setQuote(savedQuote);
      return;
    }

    // Get today's quote deterministically
    const todayQuote = getDailyQuote(todayKey);
    setQuote(todayQuote);
    localStorage.setItem(DATE_STORAGE_KEY, todayKey);
    localStorage.setItem(QUOTE_STORAGE_KEY, todayQuote);
  };

  useEffect(() => {
    loadTodayQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Countdown timer + auto reload at midnight
  useEffect(() => {
    const tick = () => {
      const ms = getMsUntilNextMidnight();
      setMsLeft(ms);
      if (ms <= 1000) loadTodayQuote();
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="py-16 bg-accent">
      <div className="container mx-auto px-4 text-center">
        <p className="font-display text-accent-foreground/70 text-sm tracking-[0.2em] mb-3">
          DAILY MOTIVATION
        </p>

        <p className="font-body text-accent-foreground/70 text-sm mb-6">
          Next quote in <span className="font-semibold">{countdownText}</span>
        </p>

        {quote && (
          <blockquote className="font-display text-2xl md:text-4xl text-accent-foreground max-w-4xl mx-auto">
            "{quote}"
          </blockquote>
        )}
      </div>
    </section>
  );
};