"use server";

import { site } from "@/content/site";

export type ContactState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<Field, string>>;
      values?: Partial<Record<Field, string>>;
    };

type Field = "name" | "email" | "company" | "type" | "industry" | "goal" | "budget" | "timeline" | "message";

const LIMITS: Record<Field, number> = {
  name: 120,
  email: 200,
  company: 160,
  type: 80,
  industry: 80,
  goal: 80,
  budget: 60,
  timeline: 60,
  message: 5000,
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Handles the project enquiry form.
 *
 * Delivery uses Resend (https://resend.com) when RESEND_API_KEY and CONTACT_TO_EMAIL are set.
 * Without them, enquiries are logged in development and rejected in production, so a
 * misconfigured deploy never silently drops a lead.
 */
export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("website") ?? "").length > 0) return { status: "success", name: "" };

  const values = Object.fromEntries(
    (Object.keys(LIMITS) as Field[]).map((k) => [
      k,
      String(formData.get(k) ?? "")
        .trim()
        .slice(0, LIMITS[k]),
    ]),
  ) as Record<Field, string>;

  const fieldErrors: Partial<Record<Field, string>> = {};
  if (values.name.length < 2) fieldErrors.name = "Please tell us your name.";
  if (!EMAIL.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (values.message.length < 20) fieldErrors.message = "A sentence or two about the project helps us reply properly.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const subject = `New project enquiry — ${values.name}${values.company ? ` (${values.company})` : ""}`;
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || "—"}`,
    `Brief: We want to build ${values.type || "—"} for ${values.industry || "—"} that will ${values.goal || "—"}.`,
    `Budget: ${values.budget || "—"}`,
    `Timeline: ${values.timeline || "—"}`,
    "",
    values.message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email delivery not configured. Enquiry received:\n" + text);
      return { status: "success", name: values.name.split(" ")[0] };
    }
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL missing — enquiry not delivered.");
    return {
      status: "error",
      message: `Sorry — our form is temporarily unavailable. Please email ${site.contact.email} instead.`,
      values,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? `Brainum website <website@${new URL(site.url).hostname}>`,
        to: [to],
        reply_to: values.email,
        subject,
        text,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return {
      status: "error",
      message: `Something went wrong sending your message. Please try again or email ${site.contact.email}.`,
      values,
    };
  }

  return { status: "success", name: values.name.split(" ")[0] };
}
