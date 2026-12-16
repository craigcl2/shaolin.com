import { cacheLife } from "next/cache";
import { quotes } from "../quotes";
import { QuoteSwitcher } from "./QuoteSwitcher";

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

export async function QuoteOfTheDay() {
  "use cache";
  // Prerendered, then regenerated at most hourly so the pick follows the date.
  cacheLife({ stale: 300, revalidate: 3600, expire: 86_400 });

  const { dayNumber, label } = today();
  const index = dayNumber % quotes.length;
  // Today's quote is rendered on the server; "Show another" swaps it in the browser.
  return <QuoteSwitcher today={quotes[index]} todayIndex={index} label={label} />;
}
