import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import OrderConfirmed from "@/components/OrderConfirmed";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/constants";
import { HANDLING_DAYS, PAYMENT_METHODS } from "@/lib/order";

/**
 * Landing page after /api/order/ accepts an order. The order number and the
 * chosen payment method arrive in the query string; the office and the buyer
 * both already have the email. Noindex and absent from the sitemap.
 */
export const metadata: Metadata = {
  title: "Order Received",
  description:
    "Your custom wax paper order has reached The Wax Papers. We email a free digital proof before anything is printed, then invoice you once you approve it.",
  robots: { index: false, follow: true },
};

export default function OrderConfirmedPage() {
  return (
    <>
      <Breadcrumb crumbs={[{ label: "Order received" }]} />
      <section className="py-14" style={{ backgroundColor: "var(--color-cream-light)" }}>
        <div className="max-w-2xl mx-auto px-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: "var(--color-gold-pale)" }}>
            <svg className="w-8 h-8" style={{ color: "var(--color-gold-text)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Thank you, your order is in</h1>
          <p className="mb-6" style={{ color: "var(--color-text-muted)" }}>
            Your order is with our production team and a copy is on its way to your inbox. Keep the order number below for any
            question about it.
          </p>
          <Suspense fallback={null}>
            <OrderConfirmed part="ref" />
          </Suspense>

          <h2 className="text-xl font-bold mt-8 mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--color-charcoal)" }}>
            What happens next
          </h2>
          <ol className="grid gap-3 text-left rounded-xl p-6 mb-8" style={{ backgroundColor: "var(--color-white, #fff)", border: "1px solid var(--color-paper)" }}>
            {[
              ["We check the artwork and send a free digital proof", "Within 24 hours, Monday to Friday. If a file is missing we ask for it first."],
              ["You approve the proof, or ask for changes", "Nothing is printed before you approve it. Change it as many times as you need."],
              ["Payment", null],
              ["Production and delivery", `Production takes ${HANDLING_DAYS[0]} to ${HANDLING_DAYS[1]} working days from approval, then your order is dispatched to your UK address.`],
            ].map(([title, text], index) => (
              <li key={title} className="flex items-start gap-3 text-sm">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: "var(--color-brown-dark)" }}>
                  {index + 1}
                </span>
                <span>
                  <b className="block" style={{ color: "var(--color-charcoal)" }}>{title}</b>
                  <span style={{ color: "var(--color-text-muted)" }}>
                    {text ?? <Suspense fallback={<span>{PAYMENT_METHODS[0].detail}</span>}><OrderConfirmed part="pay" /></Suspense>}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mb-6 text-sm" style={{ color: "var(--color-text-muted)" }}>
            Delivery and returns are covered in our <Link href="/terms-and-conditions" className="underline">terms and conditions</Link>.
            Questions? Call <a href={`tel:${SITE_PHONE}`} className="underline">{SITE_PHONE}</a> or email{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="underline">{SITE_EMAIL}</a> and quote your order number.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">Browse all papers</Link>
            <Link href="/get-quote" className="btn-secondary">Request a quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
