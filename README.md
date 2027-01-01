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
| `worker/` | The Cloudflare Worker that saves contact messages in a database |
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

The form's Server Action (`src/app/contact/actions.ts`) checks the message and passes it to a small Cloudflare Worker in `worker/`, which saves it in a Cloudflare D1 database called `shaolin-contact`. Each message is one row in the `messages` table: `id`, `created_at` (UTC), `name`, `email` and `message`. **Nothing is emailed**, so look at the database now and then.

The site and the Worker share a password, so nobody else can use the Worker. The Worker can only add messages, not show them; reading them takes a sign-in to the Cloudflare account. Until the site has both settings below, the form shows as "not switched on yet".

### Reading the messages

Cloudflare dashboard → **Storage & databases** → **D1** → `shaolin-contact` → **Explore Data** → `messages`. Or, from `worker/`:

```powershell
npx wrangler d1 execute shaolin-contact --remote --command "SELECT * FROM messages ORDER BY id DESC LIMIT 20"
```

To answer someone, write to the address in the `email` column.

### Setting up, once

Run the commands from `worker/`, after `npm install`.

1. **Create the database:** `npx wrangler d1 create shaolin-contact`. Put the `database_id` it prints in `wrangler.jsonc`, replacing the one there.
2. **Create the table:** `npx wrangler d1 migrations apply shaolin-contact --remote`.
3. **Publish the Worker:** `npm run deploy`. Note the `workers.dev` address it prints.
4. **Give the Worker its password:** `npx wrangler secret put CONTACT_TOKEN` – a long random password (the command asks for it).
5. **Give the site the matching settings** in Vercel → Settings → Environment Variables, then redeploy:

   | Variable | Value |
   |---|---|
   | `CONTACT_WORKER_URL` | the Worker's `workers.dev` address |
   | `CONTACT_WORKER_TOKEN` | the same password as `CONTACT_TOKEN` |

6. Send a test message from the live site and check that it appears in the database. The Worker's logs, including failed saves, are under Workers & Pages → shaolin-contact → Logs.

### Trying it locally

In `worker/`, put `CONTACT_TOKEN=local-test-token` in `.dev.vars` (not committed), create the local table with `npx wrangler d1 migrations apply shaolin-contact --local`, then run `npm run dev`. Messages go to a database on this computer; read them with the command above, using `--local` instead of `--remote`. Point the site at the Worker in `.env.local` (not committed) with `CONTACT_WORKER_URL=http://localhost:8787` and `CONTACT_WORKER_TOKEN` set to the same password, then `npm run dev` in the main folder.

The Worker isn't deployed by pushing to GitHub – after changing `worker/`, run `npm run deploy` there. After adding a file to `worker/migrations/`, apply it with `--remote` first.
