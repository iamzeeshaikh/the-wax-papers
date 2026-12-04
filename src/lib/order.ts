/**
 * One set of ordering facts for every surface that sells: the product-page
 * order box, /checkout/, /api/order/ (which re-prices every line from here and
 * never trusts the browser) and the order emails.
 *
 * Every value is already published on the site: the per-sheet "from" price in
 * constants.ts (the same figure as the Product Offer), the 250-sheet minimum
 * from the product specifications, 7–10 working days from artwork approval,
 * free delivery to UK addresses (owner, 2026-11-05; terms §6), prices in GBP excluding VAT (terms §4)
 * and defects reported within 7 days of delivery (terms §7). Payment is a
 * PayPal invoice or a bank transfer invoice sent after the free digital proof
 * is approved; no card is taken on the site and there is no cash on delivery.
 */
import { FROM_PRICE_GBP, PRICE_CURRENCY } from "./constants";
import { getAllSlugs, getProduct } from "./products";

export const UNIT_PRICE = FROM_PRICE_GBP; // 0.06
export const CURRENCY = PRICE_CURRENCY; // GBP
export const PACK_QTY = 250; // "Minimum orders start from 250 sheets"
export const MIN_QTY = PACK_QTY;
export const MAX_QTY = PACK_QTY * 50; // 12,500 sheets per line online; more goes through a quote
export const UNIT = "sheet";

export const money = (n: number) =>
  `£${Number(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const UNIT_PRICE_TEXT = money(UNIT_PRICE);

/** Every quantity the order box and checkout offer: 250, 500 … 12,500. */
export const QUANTITIES = Array.from({ length: MAX_QTY / PACK_QTY }, (_, i) => (i + 1) * PACK_QTY);

/** Snaps any number to a legal run: a multiple of 250 between 250 and 12,500, or 0 if unusable. */
export const normalizeQty = (raw: unknown) => {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(MAX_QTY, Math.max(MIN_QTY, Math.round(n / PACK_QTY) * PACK_QTY));
};
export const lineTotal = (qty: number) => Math.round(qty * UNIT_PRICE * 100) / 100;

export const HANDLING_DAYS: [number, number] = [7, 10]; // working days from artwork approval
/** Courier transit after dispatch, working days (sister-site default, /shipping-policy). */
export const TRANSIT_DAYS: [number, number] = [2, 3];
export const DEFECT_DAYS = 7; // terms §7: defect claims within 7 days of delivery
/** Replacement dispatched or refund issued within this many working days of an accepted claim (/returns-policy). */
export const REMEDY_DAYS = 10;

export type ShipCountry = { code: "GB"; name: string };
export const SHIP_COUNTRIES: ShipCountry[] = [{ code: "GB", name: "United Kingdom" }];

export type PaymentMethod = { id: "paypal" | "bank"; name: string; detail: string };
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "paypal",
    name: "PayPal invoice",
    detail:
      "We email a PayPal invoice once you approve your free digital proof. Pay with your PayPal balance or by card through PayPal. Production starts when it is paid.",
  },
  {
    id: "bank",
    name: "Bank transfer",
    detail:
      "We email an invoice with our bank details once you approve your free digital proof. Production starts when the transfer arrives.",
  },
];
export const PAYMENT_LINE =
  "Pay by PayPal invoice or bank transfer after you approve your free digital proof. No payment is taken on the site.";

/** slug → product title, for the checkout summary and the order API. */
export const catalog = (): Record<string, string> =>
  Object.fromEntries(getAllSlugs().map((slug) => [slug, getProduct(slug)?.title ?? slug]));
