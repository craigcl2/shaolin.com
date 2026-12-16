// Contact form delivery through Resend (https://resend.com). Set these in
// Vercel → Project → Settings → Environment Variables, then redeploy:
//
//   RESEND_API_KEY      API key from resend.com
//   CONTACT_TO_EMAIL    Where messages are delivered
//   CONTACT_FROM_EMAIL  Optional sender, e.g. "shaolin.com <hello@shaolin.com>",
//                       once shaolin.com is verified as a domain in Resend.
//                       Without it, Resend's test sender is used, which can
//                       only deliver to the email address of the Resend account.
//
// Until the first two are set, the form shows as "not switched on yet".

export type ContactConfig = { apiKey: string; to: string; from: string };

export function getContactConfig(): ContactConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !to) return null;
  return {
    apiKey,
    to,
    from: process.env.CONTACT_FROM_EMAIL?.trim() || "shaolin.com <onboarding@resend.dev>",
  };
}

export function isContactConfigured(): boolean {
  return getContactConfig() !== null;
}
