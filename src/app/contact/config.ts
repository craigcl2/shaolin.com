// Contact form delivery: messages go to a small Cloudflare Worker
// (worker/ in this repository), which emails them through Cloudflare Email
// Routing. Set these in Vercel → Project → Settings → Environment Variables,
// then redeploy:
//
//   CONTACT_WORKER_URL    The Worker's address, e.g. https://shaolin-contact.<name>.workers.dev
//   CONTACT_WORKER_TOKEN  Shared password; the same value as the Worker's CONTACT_TOKEN secret
//
// Until both are set, the form shows as "not switched on yet".

export type ContactConfig = { url: string; token: string };

export function getContactConfig(): ContactConfig | null {
  const url = process.env.CONTACT_WORKER_URL?.trim();
  const token = process.env.CONTACT_WORKER_TOKEN?.trim();
  if (!url || !token) return null;
  return { url, token };
}

export function isContactConfigured(): boolean {
  return getContactConfig() !== null;
}
