# shaolin.com

A two-page Next.js site: a home page (ink-wash hero of Shaolin Temple in the mountains, welcome text, a daily quote, "Watch this space") and a contact page. Hosted on Vercel; every push to `main` deploys.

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

The form's Server Action (`src/app/contact/actions.ts`) checks the message and passes it to a small Cloudflare Worker in `worker/`, which emails it to you through Cloudflare Email Routing – the same way dragonclawgaming.com does. The email comes from `website@shaolin.com` with the visitor's address as Reply-To, so replying answers them. Your address is never in the page or this repository: it is a Worker secret.

The site and the Worker share a password, so nobody else can use the Worker to send email. Until the site has both settings below, the form shows as "not switched on yet".

### Setting up, once

1. **Turn on Email Routing for shaolin.com.** Cloudflare dashboard → shaolin.com → **Email** → **Email Routing** → turn it on; it adds the DNS records it needs.
2. **Check your inbox is a verified destination** on the **Destination addresses** tab (it is shared across your Cloudflare account, so the one used for dragonclawgaming.com already counts).
3. **Publish the Worker** (from `worker/`, after `npm install`): `npm run deploy`. Note the `workers.dev` address it prints.
4. **Give the Worker its secrets** (each command asks for the value):
   - `npx wrangler secret put CONTACT_TO` – the verified inbox
   - `npx wrangler secret put CONTACT_TOKEN` – a long random password
5. **Give the site the matching settings** in Vercel → Settings → Environment Variables, then redeploy:

   | Variable | Value |
   |---|---|
   | `CONTACT_WORKER_URL` | the Worker's `workers.dev` address |
   | `CONTACT_WORKER_TOKEN` | the same password as `CONTACT_TOKEN` |

6. Send yourself a test message from the live site. The Worker's logs, including failed sends, are under Workers & Pages → shaolin-contact → Logs.

### Trying it locally

Run the Worker with `npm run dev` in `worker/` (it reads `CONTACT_TO` and `CONTACT_TOKEN` from `worker/.dev.vars`, not committed; any address works). Nothing is emailed locally: each message is saved as an `.eml` file under `worker/.wrangler/tmp/email/`. Point the site at it in `.env.local` (not committed) with `CONTACT_WORKER_URL=http://localhost:8787` and the same token, then `npm run dev` in the main folder.

The Worker isn't deployed by pushing to GitHub – after changing `worker/`, run `npm run deploy` there.
