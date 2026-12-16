import type { ReactNode } from "react";
import type { Quote } from "../quotes";

/** Shorter quotes get bigger type, so every card feels balanced. */
function textSize(text: string) {
  if (text.length < 140) return "text-[1.75rem] leading-snug sm:text-4xl sm:leading-tight";
  if (text.length < 320) return "text-2xl leading-snug sm:text-[1.85rem]";
  return "text-xl leading-relaxed sm:text-2xl sm:leading-snug";
}

export function QuoteCard({ quote, heading, actions }: { quote: Quote; heading: string; actions?: ReactNode }) {
  const indent = "pl-5 sm:pl-8";
  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-card-border bg-card px-6 py-9 shadow-xl shadow-black/[0.04] backdrop-blur-sm sm:px-12 sm:py-12">
      <header className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 id="quote-heading" className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
          {heading}
        </h2>
        {actions ? <div className="ml-auto flex shrink-0 items-center gap-1">{actions}</div> : null}
      </header>

      {/* Announced to screen readers when "Show another" swaps the quote. */}
      <div aria-live="polite">
        {quote.context ? (
          <p className={`relative mt-8 font-display text-lg italic leading-7 text-muted ${indent}`}>{quote.context}</p>
        ) : null}

        <blockquote className={`relative border-l-2 border-accent/70 ${indent} ${quote.context ? "mt-4" : "mt-8"}`}>
          <p className={`whitespace-pre-line font-display font-medium ${textSize(quote.text)}`}>{quote.text}</p>
        </blockquote>

        {/* The classical Chinese original (quote.zh) is kept in quotes.ts but not shown for now. */}

        <footer className={`relative mt-8 ${indent}`}>
          <p className="font-display text-xl font-semibold">– {quote.by}</p>
          <p className="mt-1 text-sm text-muted">
            <cite className="not-italic">{quote.source}</cite>
          </p>
          {quote.note ? <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{quote.note}</p> : null}
        </footer>
      </div>

      <p className="relative mt-10 border-t border-card-border pt-5 text-xs leading-5 text-muted">
        A new quote every day at midnight Pacific time. English translations from the classical Chinese are
        shaolin.com’s own.
      </p>
    </article>
  );
}
