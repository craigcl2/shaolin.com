// Saves shaolin.com contact-form messages to a Cloudflare D1 database.
//
// Only the site's Server Action (src/app/contact/actions.ts) calls this: it
// sends a shared token, and any request without it gets 401. It can only add
// messages; nothing here reads them back. README.md says how to view them.
//
// Secret (never in this repository):
//   CONTACT_TOKEN  shared with the site's CONTACT_WORKER_TOKEN on Vercel
// The DB binding is in wrangler.jsonc; the table is in migrations/.

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const worker = {
  async fetch(request, env) {
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
    const token = env.CONTACT_TOKEN?.trim();
    if (!token || !(await sameText(request.headers.get("Authorization") ?? "", `Bearer ${token}`))) {
      return json({ error: "Unauthorized." }, 401);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid request." }, 400);
    }
    const field = (k) => (typeof body?.[k] === "string" ? body[k].trim() : "");
    const name = field("name"), email = field("email"), message = field("message");

    // The site checks these too; this guards the Worker on its own.
    if (!name || name.length > LIMITS.name) return json({ error: "Invalid name." }, 400);
    if (!EMAIL.test(email) || email.length > LIMITS.email) return json({ error: "Invalid email." }, 400);
    if (!message || message.length > LIMITS.message) return json({ error: "Invalid message." }, 400);

    if (!env.DB) {
      console.error("contact database is not configured");
      return json({ error: "Not configured." }, 503);
    }

    try {
      await env.DB.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)")
        .bind(name, email, message)
        .run();
    } catch (err) {
      console.error("save failed", err && err.message);
      return json({ error: "Save failed." }, 500);
    }
    return json({ ok: true });
  },
};

export default worker;

// Compares two strings in constant time (by hashing both first).
async function sameText(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([a, b].map((s) => crypto.subtle.digest("SHA-256", enc.encode(s))));
  return crypto.subtle.timingSafeEqual(ha, hb);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
