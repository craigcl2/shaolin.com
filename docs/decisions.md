# Decisions

What was decided, when and why, newest first. The pull request has the details.

- **2026-12-31 – Contact messages are saved in a Cloudflare D1 database, not emailed.** The site owner asked for a database instead of email. D1 works with the existing Worker and Cloudflare account, so there is no new account or connection string. (PR 14)
- **2026-12-18 – The home page intro uses the supplied wording exactly.** Copy edits to it were undone. (PR 12)
- **2026-12-16 – Visitors can see more quotes, but the quote of the day stays the same for everyone.** The full list loads only when someone asks for another. (PR 9)
- **2026-12-16 – Simpler, shorter hero.** The buttons, tag line and quote label went, so the quote starts on the first screen. (PR 7)
- **2026-12-16 – Not merged: hiding the mountain gate at some window sizes.** The shorter hero made it unnecessary. (PR 6, closed)
- **2026-12-16 – The Chinese originals are not shown.** They stay in `src/app/quotes.ts`, so they can come back with a small change. (PR 5)
- **2026-12-16 – The temple gate's name plaque is blank.** No official names or marks, so nothing suggests a link to the temple. (PR 4)
- **2026-12-16 – Contact messages go through Cloudflare Email Routing, not Resend.** It needs no extra email account. (PR 2)
