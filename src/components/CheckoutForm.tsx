"use client";

/**
 * Checkout: order lines from localStorage (plus ?add=&qty= from the order box),
 * live totals and a multipart POST to /api/order/. The server re-prices every
 * line from src/lib/order.ts; the totals here are a preview only.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import FormSeals from "./FormSeals";
import { CART_KEY } from "./OrderBox";
import {
  UNIT_PRICE, UNIT_PRICE_TEXT, PACK_QTY, MAX_QTY, QUANTITIES, SHIP_COUNTRIES, PAYMENT_METHODS, HANDLING_DAYS, money,
} from "@/lib/order";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/constants";

type Line = { slug: string; qty: number };
type Props = { catalog: Record<string, string> };

const snap = (n: unknown) => {
  const v = Math.round(Number(n));
  if (!Number.isFinite(v) || v <= 0) return 0;
  return Math.min(MAX_QTY, Math.max(PACK_QTY, Math.round(v / PACK_QTY) * PACK_QTY));
};

export default function CheckoutForm({ catalog }: Props) {
  const [cart, setCart] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<{ kind: "error" | "sending"; text: string } | null>(null);
  const [artworkName, setArtworkName] = useState("");
  const loaded = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    let lines: Line[] = [];
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      lines = Array.isArray(raw) ? raw : [];
    } catch { lines = []; }
    const params = new URLSearchParams(window.location.search);
    const add = params.get("add");
    if (add && catalog[add]) {
      const qty = snap(params.get("qty")) || PACK_QTY;
      const hit = lines.find((l) => l && l.slug === add);
      if (hit) hit.qty = qty; else lines.push({ slug: add, qty });
      try { history.replaceState(null, "", "/checkout"); } catch { /* ignore */ }
    }
    lines = lines.filter((l) => l && catalog[l.slug]).map((l) => ({ slug: l.slug, qty: snap(l.qty) || PACK_QTY }));
    setCart(lines);
    setReady(true);
    try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch { /* ignore */ }
  }, [catalog]);

  const save = (next: Line[]) => {
    setCart(next);
    try { localStorage.setItem(CART_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const totals = useMemo(() => {
    const sheets = cart.reduce((s, l) => s + l.qty, 0);
    const total = Math.round(cart.reduce((s, l) => s + l.qty * UNIT_PRICE, 0) * 100) / 100;
    return { sheets, total };
  }, [cart]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus(null);
    if (!cart.length) { setStatus({ kind: "error", text: "Your order is empty. Choose a paper first." }); return; }
    const bad = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[required]")).filter((f) => !f.checkValidity());
    bad.forEach((f) => f.setAttribute("aria-invalid", "true"));
    if (bad.length) { bad[0].focus(); setStatus({ kind: "error", text: "Please fill in the highlighted fields." }); return; }
    const data = new FormData(form);
    data.set("items", JSON.stringify(cart));
    data.set("submitted_at", String(loaded.current));
    data.set("source_url", window.location.href);
    setStatus({ kind: "sending", text: "Placing your order…" });
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") w.gtag("event", "begin_checkout", { currency: "GBP", value: totals.total });
    try {
      const res = await fetch("/api/order", { method: "POST", body: data, headers: { Accept: "application/json" } });
      const result = await res.json().catch(() => ({ ok: false, error: "We could not place the order just now" }));
      if (!result?.ok) throw new Error(result?.error || "We could not place the order just now");
      if (typeof w.gtag === "function") w.gtag("event", "purchase", { transaction_id: result.ref, currency: "GBP", value: result.total });
      try { localStorage.removeItem(CART_KEY); } catch { /* ignore */ }
      window.location.assign(`/order-confirmed?ref=${encodeURIComponent(result.ref)}&pay=${encodeURIComponent(result.payment)}`);
    } catch (err) {
      setStatus({ kind: "error", text: `${err instanceof Error ? err.message : "We could not place the order just now"}. Please try again, or call ${SITE_PHONE}.` });
    }
  }

  const sending = status?.kind === "sending";

  return (
    <form ref={formRef} id="checkout-form" className="checkout" method="post" action="/api/order" encType="multipart/form-data" onSubmit={submit} noValidate>
      <div className="checkout__main">
        <section className="checkout__block">
          <h2 className="checkout__h"><span className="checkout__step">1</span>Your details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="form-label" htmlFor="co-name">Full name *</label><input id="co-name" name="name" type="text" className="form-input" autoComplete="name" required maxLength={120} /></div>
            <div><label className="form-label" htmlFor="co-company">Business name</label><input id="co-company" name="company" type="text" className="form-input" autoComplete="organization" maxLength={140} /></div>
            <div><label className="form-label" htmlFor="co-email">Email *</label><input id="co-email" name="email" type="email" className="form-input" autoComplete="email" required maxLength={160} /></div>
            <div><label className="form-label" htmlFor="co-phone">Phone *</label><input id="co-phone" name="phone" type="tel" className="form-input" autoComplete="tel" required maxLength={40} /></div>
          </div>
        </section>

        <section className="checkout__block">
          <h2 className="checkout__h"><span className="checkout__step">2</span>Delivery address</h2>
          <p className="checkout__note">We deliver to UK addresses only. Production takes {HANDLING_DAYS[0]} to {HANDLING_DAYS[1]} working days from artwork approval, then your order is dispatched.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><label className="form-label" htmlFor="co-country">Country *</label>
              <select id="co-country" name="country" className="form-input" autoComplete="country" required defaultValue="GB">
                {SHIP_COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select></div>
            <div className="sm:col-span-2"><label className="form-label" htmlFor="co-address1">Street address *</label><input id="co-address1" name="address1" type="text" className="form-input" autoComplete="address-line1" required maxLength={200} /></div>
            <div className="sm:col-span-2"><label className="form-label" htmlFor="co-address2">Flat, suite or unit</label><input id="co-address2" name="address2" type="text" className="form-input" autoComplete="address-line2" maxLength={200} /></div>
            <div><label className="form-label" htmlFor="co-city">Town or city *</label><input id="co-city" name="city" type="text" className="form-input" autoComplete="address-level2" required maxLength={100} /></div>
            <div><label className="form-label" htmlFor="co-region">County</label><input id="co-region" name="region" type="text" className="form-input" autoComplete="address-level1" maxLength={60} /></div>
            <div><label className="form-label" htmlFor="co-postal">Postcode *</label><input id="co-postal" name="postal" type="text" className="form-input" autoComplete="postal-code" required maxLength={20} /></div>
          </div>
        </section>

        <fieldset className="checkout__block">
          <legend className="checkout__h"><span className="checkout__step">3</span>Payment</legend>
          <p className="checkout__note">No card is taken on this site. Choose how we invoice you once the proof is approved.</p>
          <div className="pay-choice">
            {PAYMENT_METHODS.map((m, i) => (
              <label key={m.id}>
                <input type="radio" name="payment" value={m.id} defaultChecked={i === 0} />
                <span><strong>{m.name}</strong><small>{m.detail}</small></span>
              </label>
            ))}
          </div>
        </fieldset>

        <section className="checkout__block">
          <h2 className="checkout__h"><span className="checkout__step">4</span>Artwork and notes</h2>
          <p className="checkout__note">Optional now. You can also email artwork after ordering, and our team asks for anything missing before the proof.</p>
          <div className="mb-4">
            <label className="form-label" htmlFor="co-artwork">Artwork or logo <span style={{ color: "var(--color-text-muted)", fontWeight: 400 }}>(optional)</span></label>
            <label htmlFor="co-artwork" className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer text-sm" style={{ border: "1.5px dashed var(--color-paper)", backgroundColor: "white" }}>
              <span className="truncate" style={{ color: artworkName ? "var(--color-text)" : "var(--color-text-muted)" }}>{artworkName || "PDF, AI, EPS, PNG, JPG, max 10MB"}</span>
            </label>
            <input id="co-artwork" name="artwork" type="file" className="sr-only" accept=".pdf,.ai,.eps,.png,.jpg,.jpeg" onChange={(e) => setArtworkName(e.target.files?.[0]?.name ?? "")} />
          </div>
          <div>
            <label className="form-label" htmlFor="co-notes">Size, paper, print colours or deadline <span style={{ color: "var(--color-text-muted)", fontWeight: 400 }}>(optional)</span></label>
            <textarea id="co-notes" name="notes" rows={4} maxLength={3000} className="form-input resize-y" placeholder="Sheet size, wax or greaseproof, plain or printed, the date you need delivery" />
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="co-website">Leave this field empty</label>
            <input id="co-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="submitted_at" value="" />
          <input type="hidden" name="source_url" value="" />
          <input type="hidden" name="items" value="[]" />
        </section>
      </div>

      <aside className="checkout__side">
        <div className="checkout__block checkout__summary">
          <h2 className="checkout__h">Order summary</h2>
          <p className="checkout__note"><span data-order-count>{totals.sheets.toLocaleString("en-GB")} sheets</span> at {UNIT_PRICE_TEXT} per sheet</p>
          <table className="olines">
            <tbody data-lines>
              {!ready ? null : cart.length === 0 ? (
                <tr><td colSpan={2} className="olines__empty">Your order is empty. <Link href="/">Choose a paper</Link> to add it here.</td></tr>
              ) : cart.map((l, i) => (
                <tr key={l.slug}>
                  <td>
                    <Link href={`/${l.slug}`}>{catalog[l.slug]}</Link>
                    <span className="olines__unit">{UNIT_PRICE_TEXT} per sheet</span>
                    <span className="olines__ctl">
                      <select className="form-input" aria-label={`Quantity for ${catalog[l.slug]}`} value={l.qty} onChange={(e) => { const next = cart.slice(); next[i] = { ...l, qty: snap(e.target.value) || PACK_QTY }; save(next); }}>
                        {QUANTITIES.map((q) => <option key={q} value={q}>{q.toLocaleString("en-GB")} sheets</option>)}
                      </select>
                      <button type="button" className="olines__rm" aria-label={`Remove ${catalog[l.slug]}`} onClick={() => save(cart.filter((_, j) => j !== i))}>Remove</button>
                    </span>
                  </td>
                  <td className="r">{money(Math.round(l.qty * UNIT_PRICE * 100) / 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="osum">
            <tbody>
              <tr><td>Delivery</td><td className="r">Free</td></tr>
              <tr><th scope="row">Total</th><td className="r" data-grand>{money(totals.total)}</td></tr>
            </tbody>
          </table>
          <p className="checkout__hint">Prices in pounds sterling, excluding VAT. Production {HANDLING_DAYS[0]} to {HANDLING_DAYS[1]} working days from artwork approval and payment.</p>
          {status && <p className={`form-status form-status--${status.kind}`} role="status" aria-live="polite" data-status>{status.text}</p>}
          <button type="submit" className="btn-primary w-full justify-center !py-3.5 !text-base" disabled={!ready || !cart.length || sending} data-place>
            {sending ? "Placing your order…" : "Place order"}
          </button>
          <FormSeals />
          <p className="checkout__links">
            By placing the order you agree to our <Link href="/terms-and-conditions">terms and conditions</Link>,{" "}
            <Link href="/shipping-policy">shipping policy</Link>, <Link href="/returns-policy">returns policy</Link> and{" "}
            <Link href="/privacy-policy">privacy policy</Link>. Questions? Call <a href={`tel:${SITE_PHONE}`}>{SITE_PHONE}</a> or email{" "}
            <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
          </p>
        </div>
      </aside>
    </form>
  );
}
