export const runtime = "nodejs";

/**
 * Orders from /checkout/. Every line is re-priced here from src/lib/order.ts
 * and the product catalogue, so a tampered browser can never change what an
 * order costs. The office gets the order (subject leads with the payment
 * method); the buyer gets a confirmation copy. Spam signals only LABEL the
 * email ("[Possible spam]"), they never refuse an order: no lead is ever
 * dropped. Google's Storebot test orders are labelled the same way and go
 * through like any other order.
 */
import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { sanitizeText, validateEmail, validateFile } from "@/lib/sanitize";
import { getMailFrom, getSmtpConfig } from "@/lib/mail";
import { SITE_EMAIL, SITE_NAME, SITE_PHONE, SITE_URL, SITE_DOMAIN } from "@/lib/constants";
import { getProduct } from "@/lib/products";
import {
  UNIT_PRICE, normalizeQty, lineTotal, money, SHIP_COUNTRIES, PAYMENT_METHODS, HANDLING_DAYS,
} from "@/lib/order";

/** Packaging sites send every lead and order to exactly these two inboxes. */
const RECIPIENTS = ["dev@zeecustomboxes.com", "shanimazhar82@gmail.com"];
const MAX_LINES = 30;

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
const fail = (error: string, status: number) => json({ ok: false, error }, status);
const esc = (s: string) => s; // sanitizeText already HTML-escapes every field

function orderRef() {
  const now = new Date();
  const ymd = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let tail = "";
  for (const b of randomBytes(4)) tail += alphabet[b % alphabet.length];
  return `TWPUK-${ymd}-${tail}`;
}

/** Soft per-instance rate limit, generous enough that a burst of Merchant Center test orders never trips it. */
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 40;
};

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "This endpoint accepts POST submissions from the checkout." },
    { status: 405, headers: { allow: "POST", "cache-control": "no-store" } },
  );
}

export async function POST(req: NextRequest) {
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return fail("We could not read the order. Please try again.", 400);
  }

  const v = {
    name: sanitizeText(data.get("name"), 120).trim(),
    company: sanitizeText(data.get("company"), 140).trim(),
    email: sanitizeText(data.get("email"), 160).trim(),
    phone: sanitizeText(data.get("phone"), 40).trim(),
    country: sanitizeText(data.get("country"), 2).toUpperCase() || "GB",
    address1: sanitizeText(data.get("address1"), 200).trim(),
    address2: sanitizeText(data.get("address2"), 200).trim(),
    city: sanitizeText(data.get("city"), 100).trim(),
    region: sanitizeText(data.get("region"), 60).trim(),
    postal: sanitizeText(data.get("postal"), 20).trim(),
    payment: sanitizeText(data.get("payment"), 12),
    notes: sanitizeText(data.get("notes"), 3000).trim(),
    honeypot: sanitizeText(data.get("website"), 200),
    submittedAt: Number(sanitizeText(data.get("submitted_at"), 20)),
    sourceUrl: sanitizeText(data.get("source_url"), 300),
  };
  if (!v.name) return fail("Please add your name.", 422);
  if (!validateEmail(v.email)) return fail("Please add a valid email address.", 422);
  if (!v.phone) return fail("Please add a phone number.", 422);
  if (!v.address1 || !v.city || !v.postal) return fail("Please fill in the delivery address.", 422);
  const country = SHIP_COUNTRIES.find((c) => c.code === v.country);
  if (!country) return fail("Online orders are delivered to UK addresses only. Send a quote request for anywhere else.", 422);
  const method = PAYMENT_METHODS.find((m) => m.id === v.payment) ?? PAYMENT_METHODS[0];

  // Never trust the browser's prices: rebuild every line from the catalogue.
  let raw: unknown = [];
  try { raw = JSON.parse(String(data.get("items") ?? "[]")); } catch { raw = []; }
  const lines = (Array.isArray(raw) ? raw : []).slice(0, MAX_LINES)
    .map((entry) => {
      const slug = sanitizeText((entry as { slug?: unknown })?.slug, 120);
      const qty = normalizeQty((entry as { qty?: unknown })?.qty);
      const product = getProduct(slug);
      return product && qty ? { slug, name: product.title, url: `${SITE_URL}/${slug}`, qty, total: lineTotal(qty) } : null;
    })
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  if (!lines.length) return fail("Your order is empty. Choose a paper first.", 422);
  const total = Math.round(lines.reduce((s, l) => s + l.total, 0) * 100) / 100;
  const sheets = lines.reduce((s, l) => s + l.qty, 0);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail(`Too many orders from this connection. Please call ${SITE_PHONE}.`, 429);

  // Spam signals label the email; they never refuse the order.
  const ua = req.headers.get("user-agent") || "";
  const spam: string[] = [];
  if (v.honeypot) spam.push("hidden field filled");
  if (v.submittedAt && Date.now() - v.submittedAt < 1500) spam.push("submitted under 1.5 seconds after the page loaded");
  if ((v.notes.match(/https?:\/\//gi) || []).length > 3) spam.push("more than three links in the notes");
  if (/storebot-google/i.test(ua) || /@(?:[\w-]+\.)*joonix\.net$/i.test(v.email) || /@storebotmail\./i.test(v.email)) spam.push("Google Merchant Center test order (Storebot)");
  const spamLine = spam.length ? `Spam check: ${spam.join("; ")}` : "";

  // Attachment: one artwork file, type- and size-checked; a bad file is dropped and noted, never a refusal.
  const attachments: { filename: string; content: Buffer }[] = [];
  let fileNote = "";
  const artwork = data.get("artwork");
  if (artwork instanceof File && artwork.size > 0) {
    const err = validateFile(artwork);
    if (err) fileNote = `Artwork file "${artwork.name}" was not attached: ${err.toLowerCase()}.`;
    else attachments.push({ filename: artwork.name.replace(/[^a-zA-Z0-9._-]/g, "_"), content: Buffer.from(await artwork.arrayBuffer()) });
  }

  const ref = orderRef();
  const address = [v.address1, v.address2, [v.city, v.region, v.postal].filter(Boolean).join(", "), country.name].filter(Boolean).join("\n");
  const payLine = `${method.name}: send the invoice after the customer approves the proof`;
  const itemText = lines.map((l) => `- ${l.name}: ${l.qty.toLocaleString("en-GB")} sheets, ${money(l.total)}`).join("\n");
  const td = 'style="padding:7px 12px;border-bottom:1px solid #e8dcc8;font-family:Arial,sans-serif;font-size:14px"';
  const itemHtml = `<table style="border-collapse:collapse;max-width:760px">${lines
    .map((l) => `<tr><td ${td}><a href="${l.url}">${esc(l.name)}</a></td><td ${td}>${l.qty.toLocaleString("en-GB")} sheets</td><td ${td} align="right">${money(l.total)}</td></tr>`)
    .join("")}<tr><td ${td}>Delivery</td><td ${td}></td><td ${td} align="right">UK address, confirmed on the invoice</td></tr><tr><th align="left" ${td}>Total (excl. VAT)</th><td ${td}></td><th ${td} align="right">${money(total)}</th></tr></table>`;

  const officeText = [
    `PAYMENT: ${payLine}`, spamLine, `Order ${ref}`, "", itemText,
    `Total: ${money(total)} (excl. VAT) for ${sheets.toLocaleString("en-GB")} sheets at ${money(UNIT_PRICE)} per sheet; delivery to be confirmed on the invoice`, "",
    `Name: ${v.name}`, v.company ? `Business: ${v.company}` : "", `Email: ${v.email}`, `Phone: ${v.phone}`, "", "Deliver to:", address, "",
    v.notes ? `Notes: ${v.notes}` : "", fileNote, attachments.length ? `Attached: ${attachments.map((a) => a.filename).join(", ")}` : "No artwork attached.",
    v.sourceUrl ? `Submitted from: ${v.sourceUrl}` : "", `Received: ${new Date().toISOString().replace("T", " ").slice(0, 19)} UTC`, `Site: ${SITE_DOMAIN}`,
  ].filter((x) => x !== "").join("\n");
  const officeHtml = `<div style="font-family:Arial,Helvetica,sans-serif;color:#2d2a26;line-height:1.5">
<p style="font-size:16px;background:#f0e4c8;padding:10px 12px;margin:0 0 10px"><b>PAYMENT:</b> ${esc(payLine)}</p>
${spamLine ? `<p style="background:#fde3d8;padding:8px 12px;margin:0 0 10px">${esc(spamLine)}</p>` : ""}
<h2 style="margin:0 0 10px;font-size:19px">Order ${ref}</h2>${itemHtml}
<p>${esc(v.name)}${v.company ? `<br>${esc(v.company)}` : ""}<br><a href="mailto:${esc(v.email)}">${esc(v.email)}</a><br>${esc(v.phone)}</p>
<p><b>Deliver to</b><br>${esc(address).replace(/\n/g, "<br>")}</p>
${v.notes ? `<p><b>Notes</b><br>${esc(v.notes).replace(/\n/g, "<br>")}</p>` : ""}
${fileNote ? `<p style="color:#8a1c1c">${esc(fileNote)}</p>` : ""}
<p style="color:#6b6560;font-size:13px">${attachments.length ? `Attached: ${esc(attachments.map((a) => a.filename).join(", "))}` : "No artwork attached."}${v.sourceUrl ? ` · Submitted from ${esc(v.sourceUrl)}` : ""} · ${SITE_DOMAIN}</p></div>`;

  const steps = [
    "We check your artwork and email a free digital proof within 24 hours.",
    "You approve the proof or ask for changes. Nothing prints before you approve.",
    method.detail,
    `Production takes ${HANDLING_DAYS[0]} to ${HANDLING_DAYS[1]} working days from approval, then your order is dispatched to your UK address.`,
  ];
  const buyerText = [
    `Hi ${v.name},`, "", `Thank you for your order ${ref} with ${SITE_NAME}.`, "", itemText, "Delivery: UK address, confirmed on your invoice",
    `Total: ${money(total)} (excl. VAT)`, `Payment: ${method.name}`, "", "What happens next:", ...steps.map((s, i) => `${i + 1}. ${s}`), "",
    "Deliver to:", address, "", `Questions? Call ${SITE_PHONE} or reply to this email and quote your order number.`, `${SITE_NAME} UK`, SITE_URL,
  ].join("\n");
  const buyerHtml = `<div style="font-family:Arial,Helvetica,sans-serif;color:#2d2a26;font-size:15px;line-height:1.5">
<p>Hi ${esc(v.name)},</p><p>Thank you for your order <b>${ref}</b> with ${SITE_NAME}.</p>${itemHtml}<p><b>Payment:</b> ${esc(method.name)}</p>
<p><b>What happens next</b></p><ol>${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
<p><b>Deliver to</b><br>${esc(address).replace(/\n/g, "<br>")}</p>
<p>Questions? Call ${SITE_PHONE} or reply to this email and quote your order number.</p><p>${SITE_NAME} UK<br>${SITE_URL}</p></div>`;

  // ORDER_DRY_RUN=1 (local QA only, never set on Vercel) skips the SMTP send and still returns a real order number.
  if (process.env.ORDER_DRY_RUN === "1") {
    console.log("[order] dry run", ref, money(total), method.id, country.code, spamLine || "clean");
    return json({ ok: true, ref, total, payment: method.id, dryRun: true });
  }

  const smtp = getSmtpConfig();
  if (!smtp.configured) {
    console.error("[order] SMTP not configured; order lost unless logged:", ref, officeText);
    return fail(`Our mail service is temporarily unavailable. Please call ${SITE_PHONE} or email ${SITE_EMAIL} and we will take the order by hand.`, 503);
  }
  const transporter = nodemailer.createTransport({ host: smtp.host, port: smtp.port, secure: smtp.secure, auth: { user: smtp.user, pass: smtp.pass } });

  try {
    await transporter.sendMail({
      from: getMailFrom(),
      to: RECIPIENTS.join(", "),
      replyTo: v.email,
      subject: `${spam.length ? "[Possible spam] " : ""}New order ${ref}: ${money(total)}, ${method.name} | ${SITE_DOMAIN}`,
      text: officeText,
      html: officeHtml,
      attachments,
    });
  } catch (err) {
    console.error("[order] office send failed", ref, err instanceof Error ? err.message : err);
    return fail(`We could not send your order just now. Please try again, or call ${SITE_PHONE}.`, 502);
  }
  // The buyer's copy is a courtesy; if it fails the order still stands.
  try {
    await transporter.sendMail({ from: getMailFrom(), to: v.email, replyTo: SITE_EMAIL, subject: `Your order ${ref} with ${SITE_NAME}`, text: buyerText, html: buyerHtml });
  } catch (err) {
    console.error("[order] buyer copy failed", ref, err instanceof Error ? err.message : err);
  }
  console.log("[order] accepted", ref, money(total), `${sheets} sheets`, method.id, spamLine || "clean");
  return json({ ok: true, ref, total, payment: method.id });
}
