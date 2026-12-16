"use server";

import { getContactConfig } from "./config";
import type { ContactField, ContactState } from "./state";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const THANKS = "Thank you – your message is on its way. We’ll get back to you soon.";
const FAILED = "Sorry – your message couldn’t be sent just now. Please try again in a little while.";

export async function sendMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const field = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const values: Record<ContactField, string> = {
    name: field("name"),
    email: field("email"),
    message: field("message"),
  };

  // People never see the "website" field; bots fill it in. Pretend it worked.
  if (field("website")) return { status: "success", message: THANKS };

  const errors: Partial<Record<ContactField, string>> = {};
  if (!values.name) errors.name = "Please tell us your name.";
  else if (values.name.length > 100) errors.name = "Please keep your name under 100 characters.";
  if (!EMAIL.test(values.email) || values.email.length > 200) errors.email = "Please enter a valid email address.";
  if (values.message.length < 10) errors.message = "Please write a little more – at least 10 characters.";
  else if (values.message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const config = getContactConfig();
  if (!config) {
    return {
      status: "error",
      message: "Sorry – the contact form isn’t switched on yet. Please try again later.",
      values,
    };
  }

  // Hand the message to the email Worker (worker/index.js).
  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values.name.replace(/\s+/g, " "),
        email: values.email,
        message: values.message,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Contact form: the email Worker answered ${response.status}`);
      return { status: "error", message: FAILED, values };
    }
  } catch (error) {
    console.error("Contact form: could not reach the email Worker", error);
    return { status: "error", message: FAILED, values };
  }

  return { status: "success", message: THANKS };
}
