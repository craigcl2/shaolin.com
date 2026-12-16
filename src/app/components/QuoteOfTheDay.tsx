import { cacheLife } from "next/cache";
import { quotes, type Quote } from "../quotes";

const TIME_ZONE = "America/Los_Angeles"; // the quote changes at midnight Pacific time

function today() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      year: "numeric",
      month: "numeric",
      day: "numeric",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  const utc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  return {
    dayNumber: Math.floor(utc / 86_400_000),
    label: new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC",
      weekday: "long",
      month: "long",
      day: "numeric",
    }).format(utc),
  };
}

/** Shorter quotes get bigger type, so every day's card feels balanced. */
function textSize(text: string) {
  if (text.length < 140) return "text-[1.75rem] leading-snug sm:text-4xl sm:leading-tight";
  if (text.length < 320) return "text-2xl leading-snug sm:text-[1.85rem]";
  return "text-xl leading-relaxed sm:text-2xl sm:leading-snug";
}

export async function QuoteOfTheDay() {
  "use cache";
  // Prerendered, then regenerated at most hourly so the pick follows the date.
  cacheLife({ stale: 300, revalidate: 3600, expire: 86_400 });

  const { dayNumber, label } = today();
  return <QuoteCard quote={quotes[dayNumber % quotes.length]} label={label} />;
}

function QuoteCard({ quote, label }: { quote: Quote; label: string }) {
  const indent = "pl-5 sm:pl-8";
  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-card-border bg-card px-6 py-9 shadow-xl shadow-black/[0.04] backdrop-blur-sm sm:px-12 sm:py-12">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-8 select-none font-cjk text-[11rem] leading-none text-foreground/[0.045] sm:-right-6 sm:-top-12 sm:text-[16rem]"
      >
        {quote.tradition === "Taoism" ? "道" : "禪"}
      </span>

      <header className="relative flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 id="quote-heading" className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
          Quote of the day · {label}
        </h2>
        <span className="rounded-full border border-card-border px-3 py-0.5 text-xs text-muted">
          {quote.tradition === "Taoism" ? "Taoism" : "Chan Buddhism"}
        </span>
      </header>

      {quote.context ? (
        <p className={`relative mt-8 font-display text-lg italic leading-7 text-muted ${indent}`}>{quote.context}</p>
      ) : null}

      <blockquote className={`relative border-l-2 border-accent/70 ${indent} ${quote.context ? "mt-4" : "mt-8"}`}>
        <p className={`whitespace-pre-line font-display font-medium ${textSize(quote.text)}`}>{quote.text}</p>
      </blockquote>

      <p lang="zh-Hant" className={`relative mt-6 whitespace-pre-line font-cjk text-[15px] leading-8 text-muted ${indent}`}>
        {quote.zh}
      </p>

      <footer className={`relative mt-8 ${indent}`}>
        <p className="font-display text-xl font-semibold">– {quote.by}</p>
        <p className="mt-1 text-sm text-muted">
          <cite className="not-italic">{quote.source}</cite>
        </p>
        {quote.note ? <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{quote.note}</p> : null}
      </footer>

      <p className="relative mt-10 border-t border-card-border pt-5 text-xs leading-5 text-muted">
        A new quote every day at midnight Pacific time. English translations from the classical Chinese are
        shaolin.com’s own.
      </p>
    </article>
  );
}
