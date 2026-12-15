/**
 * Delivers website enquiries by email through Google Workspace SMTP.
 * Server-only: imported from the `submitEnquiry` server action.
 *
 * Required env (set on every deployment that should accept enquiries):
 *   SMTP_USER=admin@speechacademyasiaupperthomson.com
 *   SMTP_PASS=<16-character Google App Password for SMTP_USER>
 * Optional:
 *   ENQUIRY_TO=<comma-separated recipients>   (defaults to SMTP_USER)
 */

import nodemailer, { type Transporter } from "nodemailer";
import type { EnquiryFormValues } from "@/lib/enquiry-form";

const SOURCE_LABELS: Record<EnquiryFormValues["source"], string> = {
  homepage: "Homepage",
  "contact-us": "Contact Us page",
  "free-trial-class": "Free Trial Class page",
  "getting-started": "Getting Started page",
};

let transporter: Transporter | null = null;

function getConfig() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  if (!user || !pass) return null;
  const to = process.env.ENQUIRY_TO?.trim() || user;
  return { user, pass, to };
}

function getTransporter(user: string, pass: string) {
  transporter ??= nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transporter;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip CR/LF so user input can't break out of a header line. */
function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function formatSingaporeTime(date: Date) {
  return new Intl.DateTimeFormat("en-SG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Singapore",
  }).format(date);
}

function whatsappLink(details: string) {
  let digits = details.replace(/\D/g, "");
  if (digits.length === 8) digits = `65${digits}`; // local SG number
  return `https://wa.me/${digits}`;
}

export function buildEnquiryEmail(lead: EnquiryFormValues, receivedAt: Date) {
  const isEmailContact = lead.contactMethod === "Email";
  const isPhoneContact = !isEmailContact;
  const isTrial = lead.source === "free-trial-class";
  const heading = isTrial ? "New free trial request" : "New website enquiry";

  const rows: [string, string][] = [
    ["Name", lead.enquirerName],
    ["Preferred contact", lead.contactMethod],
    ["Contact details", lead.contactDetails],
    ["Learner age / stage", lead.learnerStage],
    ["Programme of interest", lead.programme],
    ["Message", lead.message || "—"],
    ["Submitted from", SOURCE_LABELS[lead.source]],
    ["Received", `${formatSingaporeTime(receivedAt)} (SGT)`],
  ];

  const text = [
    heading,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    isPhoneContact
      ? `Reply on WhatsApp: ${whatsappLink(lead.contactDetails)}`
      : "Reply to this email to respond to the parent directly.",
  ].join("\n");

  const action = isPhoneContact
    ? `<p style="margin:20px 0 0"><a href="${whatsappLink(lead.contactDetails)}" style="display:inline-block;background:#25D366;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:600">Reply on WhatsApp</a></p>`
    : `<p style="margin:20px 0 0;color:#555">Reply to this email to respond to the parent directly.</p>`;

  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;margin:0;padding:24px">
<h2 style="margin:0 0 16px;color:#c8102e">${heading}</h2>
<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;max-width:600px;width:100%">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="border-bottom:1px solid #eee;color:#666;width:180px;vertical-align:top">${escapeHtml(label)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
  )
  .join("\n")}
</table>
${action}
</body></html>`;

  const subject = headerSafe(
    `${isTrial ? "Free trial request" : "New enquiry"}: ${lead.enquirerName} · ${lead.programme} · ${lead.learnerStage}`,
  );

  return {
    subject,
    text,
    html,
    replyTo: isEmailContact ? headerSafe(lead.contactDetails) : undefined,
  };
}

export class EnquiryMailerNotConfiguredError extends Error {
  constructor() {
    super("Enquiry email is not configured (SMTP_USER / SMTP_PASS missing).");
    this.name = "EnquiryMailerNotConfiguredError";
  }
}

export async function sendEnquiryEmail(lead: EnquiryFormValues) {
  const config = getConfig();
  if (!config) throw new EnquiryMailerNotConfiguredError();

  const email = buildEnquiryEmail(lead, new Date());
  const info = await getTransporter(config.user, config.pass).sendMail({
    from: { name: "SAA-UT Website", address: config.user },
    to: config.to,
    replyTo: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
  return { messageId: info.messageId };
}
