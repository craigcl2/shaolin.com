// Emails shaolin.com contact-form messages through Cloudflare Email Routing.
//
// Only the site's Server Action (src/app/contact/actions.ts) calls this: it
// sends a shared token, and any request without it gets 401.
//
// Secrets (never in this repository):
//   CONTACT_TO     the inbox; must be a verified destination address in Email Routing
//   CONTACT_TOKEN  shared with the site's CONTACT_WORKER_TOKEN on Vercel
// CONTACT_FROM (wrangler.jsonc) is an address on shaolin.com.

import { EmailMessage } from "cloudflare:email";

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

    if (!env.MAILER || !env.CONTACT_TO || !env.CONTACT_FROM) {
      console.error("contact email is not configured");
      return json({ error: "Not configured." }, 503);
    }

    const text = `${message}\n\n– ${oneLine(name)} <${email}>\nSent from the contact form on shaolin.com, ${new Date().toUTCString()}\n`;
    const raw = mime({
      from: `shaolin.com website <${env.CONTACT_FROM}>`,
      to: env.CONTACT_TO,
      replyTo: email,
      subject: `shaolin.com: message from ${oneLine(name)}`,
      text,
      domain: env.CONTACT_FROM.split("@")[1],
    });

    try {
      await env.MAILER.send(new EmailMessage(env.CONTACT_FROM, env.CONTACT_TO, raw));
    } catch (err) {
      console.error("send failed", err && err.message);
      return json({ error: "Send failed." }, 502);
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

// Strip line breaks so a value can't add email headers.
function oneLine(s) {
  return s.replace(/[\r\n]+/g, " ").slice(0, 100);
}

function b64(s) {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

// RFC 2047 encoded header value, safe for any characters.
function encodeHeader(s) {
  return `=?UTF-8?B?${b64(s)}?=`;
}

function mime({ from, to, replyTo, subject, text, domain }) {
  const body = b64(text).replace(/.{76}/g, "$&\r\n");
  return [
    `From: ${from}`,
    `To: ${to}`,
    `Reply-To: ${oneLine(replyTo)}`,
    `Subject: ${encodeHeader(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${domain}>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    body,
  ].join("\r\n");
}
