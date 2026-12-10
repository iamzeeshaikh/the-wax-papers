import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE_URL, SITE_EMAIL, SITE_PHONE, SITE_PHONE_2, SITE_ADDRESS } from "@/lib/constants";
import { DEFECT_DAYS, REMEDY_DAYS } from "@/lib/order";

export const metadata: Metadata = {
  title: "Returns & Refunds Policy",
  description:
    "Custom-printed wax paper is made to order. If your order is defective, damaged or differs from your approved proof, report it within 7 days for a free replacement or a refund.",
  alternates: { canonical: `${SITE_URL}/returns-policy` },
};

/**
 * Defective-only returns, as terms §7 has always said (claims within 7 days of
 * delivery with photos). The 10-working-day remedy time is the portfolio
 * default and matches the Product Offer hasMerchantReturnPolicy.
 */
export default function ReturnsPolicyPage() {
  return (
    <>
      <Breadcrumb crumbs={[{ label: "Returns & Refunds Policy" }]} />
      <section className="py-16" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow">
          <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: "var(--font-heading)", color: "var(--color-charcoal)" }}>
            Returns &amp; Refunds Policy
          </h1>
          <p className="text-sm mb-10" style={{ color: "var(--color-text-muted)" }}>Last updated: December 2026</p>

          <div className="prose-brand bg-white rounded-2xl p-8" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <h2>Made to Order</h2>
            <p>
              Every sheet we supply is printed or cut to your order after you approve a free digital proof. Because it is
              made for you, we cannot accept returns for a change of mind, an over-order or artwork that was approved on the
              proof.
            </p>

            <h2>Defective, Damaged or Wrong Orders</h2>
            <p>We will put it right free of charge if your order:</p>
            <ul>
              <li>arrives damaged or misprinted,</li>
              <li>differs noticeably from the proof you approved, or</li>
              <li>is short or not the paper you ordered.</li>
            </ul>

            <h2>How to Make a Claim</h2>
            <p>
              Email <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> within {DEFECT_DAYS} days of delivery with your order
              reference and photos of the problem. There is no need to send the paper back unless we ask; if we do, we
              arrange and pay for the collection.
            </p>

            <h2>Replacement or Refund</h2>
            <p>
              Once we accept a claim you choose a free reprint or a full refund of the affected items. We dispatch the
              replacement, or issue the refund to your original payment method (PayPal or bank transfer), within{" "}
              {REMEDY_DAYS} working days. Delivery of any replacement is free.
            </p>

            <h2>Cancelling an Order</h2>
            <p>
              You can cancel free of charge at any point before you approve your proof. After approval, printing starts and
              the order can no longer be cancelled.
            </p>

            <h2>More Information</h2>
            <p>
              Delivery times and costs are in our <Link href="/shipping-policy">shipping policy</Link>. Our full{" "}
              <Link href="/terms-and-conditions">terms and conditions</Link> also apply.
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
