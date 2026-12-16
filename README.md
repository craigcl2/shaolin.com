# shaolin.com

A two-page Next.js site: a home page (ink-wash mountain hero, welcome text, a daily quote, "Watch this space") and a contact page. Hosted on Vercel; every push to `main` deploys.

## Run it locally

```powershell
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

| File | What it is |
|---|---|
| `src/app/page.tsx` | Home page |
| `src/app/contact/` | Contact page, form and the Server Action that sends messages |
| `src/app/quotes.ts` | The 90 quotes – Taoism and Chan Buddhism, alternating |
| `src/app/components/QuoteOfTheDay.tsx` | Picks today's quote (changes at midnight Pacific time) |
| `src/app/components/Landscape.tsx` | The hero illustration (SVG, colours from `globals.css`) |
| `src/app/globals.css` | Colours for light and dark mode |

## Quotes

The list cycles every 90 days. English translations are original, made from the classical Chinese kept alongside each quote. After editing the list, run:

```powershell
npm run check:quotes
```

It checks the count, unique ids, that Taoism and Chan alternate, and the punctuation (curly quotes, en dashes, full-width Chinese punctuation).

## Contact form

Messages are sent with [Resend](https://resend.com). Until these environment variables are set in Vercel (Settings → Environment Variables, then redeploy), the form shows as "not switched on yet":

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_TO_EMAIL` | Where messages should arrive |
| `CONTACT_FROM_EMAIL` | Optional. A sender such as `shaolin.com <hello@shaolin.com>` once the domain is verified in Resend. Without it, Resend's test sender is used, which only delivers to the Resend account's own email address. |

For local testing, put the same variables in `.env.local` (git-ignored).
