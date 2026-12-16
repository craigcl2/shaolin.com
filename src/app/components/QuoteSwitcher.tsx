"use client";

import { useRef, useState } from "react";
import type { Quote } from "../quotes";
import { QuoteCard } from "./QuoteCard";

// The full list is only downloaded the first time someone asks for another quote.
const loadQuotes = () => import("../quotes").then((m) => m.quotes);

/** Every index except today's, in random order. */
function shuffledOrder(count: number, skip: number) {
  const order = Array.from({ length: count }, (_, i) => i).filter((i) => i !== skip);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const action =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60";

export function QuoteSwitcher({ today, todayIndex, label }: { today: Quote; todayIndex: number; label: string }) {
  const [shown, setShown] = useState<Quote | null>(null); // null means today's quote
  const [loading, setLoading] = useState(false);
  // Quotes still to come, so none repeats until all the others have been shown.
  const queue = useRef<number[]>([]);

  async function showAnother() {
    setLoading(true);
    try {
      const all = await loadQuotes();
      if (queue.current.length === 0) queue.current = shuffledOrder(all.length, todayIndex);
      setShown(all[queue.current.pop()!]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <QuoteCard
      quote={shown ?? today}
      heading={shown ? "Another quote" : `Quote of the day · ${label}`}
      actions={
        <>
          {shown ? (
            <button type="button" onClick={() => setShown(null)} className={`${action} text-muted hover:text-foreground`}>
              Back to today’s
            </button>
          ) : null}
          <button
            type="button"
            onClick={showAnother}
            disabled={loading}
            className={`${action} text-foreground ring-1 ring-card-border hover:bg-foreground/[0.05]`}
          >
            Show another <span aria-hidden>↻</span>
          </button>
        </>
      }
    />
  );
}
