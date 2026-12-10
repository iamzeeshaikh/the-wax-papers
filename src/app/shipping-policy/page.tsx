import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE_URL, SITE_EMAIL, SITE_PHONE, SITE_PHONE_2, SITE_ADDRESS } from "@/lib/constants";
import { HANDLING_DAYS, TRANSIT_DAYS, PACK_QTY, MAX_QTY, PAYMENT_LINE } from "@/lib/order";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Free tracked delivery to any UK address on every wax paper order. Production takes 7–10 working days after proof approval, then 2–3 working days in transit.",
  alternates: { canonical: `${SITE_URL}/shipping-policy` },
};

/**
 * Delivery facts, one page. Handling = the 7–10 working days the site has
 * always published (terms §5, product specs); transit 2–3 working days and the
 * free UK delivery match the Offer shippingDetails, /checkout and the Merchant feed.
 */
export default function ShippingPolicyPage() {
  const [h1, h2] = HANDLING_DAYS;
  const [t1, t2] = TRANSIT_DAYS;
  return (
    <>
      <Breadcrumb crumbs={[{ label: "Shipping Policy" }]} />
      <section className="py-16" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow">
          <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: "var(--font-heading)", color: "var(--color-charcoal)" }}>
            Shipping Policy
          </h1>
          <p className="text-sm mb-10" style={{ color: "var(--color-text-muted)" }}>Last updated: December 2026</p>

          <div className="prose-brand bg-white rounded-2xl p-8" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <h2>Where We Deliver</h2>
            <p>
              We deliver to addresses in the United Kingdom only: England, Scotland, Wales and Northern Ireland. Online orders at{" "}
              <Link href="/checkout">checkout</Link> accept UK delivery addresses only. We do not ship outside the UK.
            </p>

            <h2>Delivery Cost</h2>
            <p>
              Delivery is free on every order, with no minimum spend. Every order goes by tracked courier, and the price you
              see at checkout is the price you pay for the paper (prices are in GBP and exclude VAT). There is no delivery
              charge added to your invoice.
            </p>

            <h2>How Long Delivery Takes</h2>
            <ul>
              <li><strong>Free digital proof:</strong> emailed within 24 hours of your order. Nothing prints until you approve it.</li>
              <li><strong>Production (handling):</strong> {h1}–{h2} working days from proof approval and payment.</li>
              <li><strong>Transit:</strong> {t1}–{t2} working days by tracked courier after dispatch.</li>
            </ul>
            <p>
              So most orders arrive {h1 + t1}–{h2 + t2} working days after you approve your proof. Working days are Monday to
              Friday, excluding UK bank holidays. Wholesale and pallet orders above {MAX_QTY.toLocaleString("en-GB")} sheets
              per paper are quoted separately and can take 7–14 working days to produce; we confirm the date before you pay.
            </p>

            <h2>Order Sizes</h2>
            <p>
              Papers are ordered online in runs of {PACK_QTY} sheets (minimum order {PACK_QTY} sheets), up to{" "}
              {MAX_QTY.toLocaleString("en-GB")} sheets per paper. For larger runs, rolls or a size we have not listed,{" "}
              <Link href="/get-quote">request a custom quote</Link>.
            </p>

            <h2>Payment</h2>
            <p>{PAYMENT_LINE} Production starts once payment is received.</p>

            <h2>Tracking and Delays</h2>
            <p>
              When your order is dispatched we email you the courier and tracking reference. If a courier delay holds up your
              delivery, we will let you know and keep you updated until it arrives.
            </p>

            <h2>Damaged or Missing Deliveries</h2>
            <p>
              If your parcel arrives damaged, or part of an order is missing, tell us within 7 days of delivery with photos and
              we will replace it free of charge. See our <Link href="/returns-policy">returns and refunds policy</Link> for
              the full process.
            </p>

            <h2>Contact</h2>
            <p>
              The Wax Papers, {SITE_ADDRESS}. Email <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> or call{" "}
              <a href={`tel:${SITE_PHONE}`}>{SITE_PHONE}</a> or{" "}
              <a href={`tel:${SITE_PHONE_2}`}>{SITE_PHONE_2}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
