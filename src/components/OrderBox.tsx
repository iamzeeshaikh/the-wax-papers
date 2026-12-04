"use client";

/**
 * Product-page order box. Shows only "Starting from £0.06 per sheet" (never a
 * pack total; the real bill is on /checkout/). "Add to order" keeps the line in
 * localStorage and opens /checkout/; without JavaScript the form still GETs
 * /checkout/?add=<slug>&qty=<n>, which the checkout reads the same way.
 */
import { useState } from "react";
import Link from "next/link";
import FormSeals from "./FormSeals";
import {
  UNIT_PRICE, UNIT_PRICE_TEXT, PACK_QTY, MAX_QTY, QUANTITIES, PAYMENT_LINE, HANDLING_DAYS, TRANSIT_DAYS, DEFECT_DAYS,
} from "@/lib/order";

export const CART_KEY = "twpuk-cart";

export default function OrderBox({ slug, title }: { slug: string; title: string }) {
  const [qty, setQty] = useState(1000);
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    let cart: { slug: string; qty: number }[] = [];
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      cart = Array.isArray(raw) ? raw.filter((l) => l && l.slug) : [];
    } catch { cart = []; }
    const line = cart.find((l) => l.slug === slug);
    if (line) line.qty = qty; else cart.push({ slug, qty });
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* private mode: the URL carries the line */ }
    setBusy(true);
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") {
      w.gtag("event", "add_to_cart", { currency: "GBP", value: Math.round(qty * UNIT_PRICE * 100) / 100, items: [{ item_id: slug, quantity: qty, price: UNIT_PRICE }] });
    }
    window.location.href = `/checkout?add=${encodeURIComponent(slug)}&qty=${qty}`;
  }

  return (
    <div className="order-box" id="order">
      <p className="order-box__title" id={`order-${slug}-heading`}>Order {title.toLowerCase()}</p>
      <p className="order-box__from"><strong>Starting from {UNIT_PRICE_TEXT} per sheet</strong></p>
      <p className="order-box__note">
        Plain or printed with your artwork. Order in runs of {PACK_QTY} sheets, up to {MAX_QTY.toLocaleString("en-GB")} per paper online.
        Free delivery to any UK address.
      </p>
      <form method="get" action="/checkout" onSubmit={submit} data-order-box data-slug={slug} data-unit={UNIT_PRICE} aria-labelledby={`order-${slug}-heading`}>
        <input type="hidden" name="add" value={slug} />
        <label className="form-label" htmlFor={`order-${slug}-qty`}>Quantity</label>
        <select id={`order-${slug}-qty`} name="qty" className="form-input" value={qty} onChange={(e) => setQty(Number(e.target.value))} data-order-qty required>
          {QUANTITIES.map((q) => (
            <option key={q} value={q}>{q.toLocaleString("en-GB")} sheets</option>
          ))}
        </select>
        <button type="submit" className="btn-primary w-full justify-center mt-4 !py-3 !text-base" disabled={busy} aria-disabled={busy} data-order-add>
          {busy ? "Added, opening checkout…" : "Add to order"}
        </button>
        <p className="order-box__hint">Add your delivery address on the next page. No payment is taken online.</p>
        <ol className="order-box__steps">
          <li>Add the papers you need, then check out with your UK delivery address.</li>
          <li>We email a free digital proof within 24 hours. Nothing prints before you approve it.</li>
          <li>{PAYMENT_LINE}</li>
          <li>Production takes {HANDLING_DAYS[0]} to {HANDLING_DAYS[1]} working days from artwork approval, then your order is dispatched free by tracked courier to your UK address.</li>
        </ol>
        <FormSeals compact />
        <p className="order-box__links">
          Free tracked delivery to the UK address you give at checkout, {TRANSIT_DAYS[0]}–{TRANSIT_DAYS[1]} working days after dispatch; full details in our{" "}
          <Link href="/shipping-policy">shipping policy</Link>. Defective or misprinted paper reported within {DEFECT_DAYS} days of delivery is replaced under our{" "}
          <Link href="/returns-policy">returns policy</Link>. More than {MAX_QTY.toLocaleString("en-GB")} sheets, rolls, or a size we have not listed?{" "}
          <Link href="/get-quote">Send a quote request</Link>.
        </p>
      </form>
    </div>
  );
}
