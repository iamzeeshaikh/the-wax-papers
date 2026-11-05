import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CheckoutForm from "@/components/CheckoutForm";
import { catalog, UNIT_PRICE_TEXT, PACK_QTY } from "@/lib/order";

/**
 * Checkout for the product-page order box. No card is taken here: the order is
 * emailed to the office and paid by PayPal invoice or bank transfer after the
 * free digital proof. Noindex and absent from the sitemap (src/app/sitemap.ts).
 */
export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Place your custom wax paper order: add a UK delivery address, choose PayPal invoice or bank transfer after the free digital proof, and we confirm by email.",
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <>
      <Breadcrumb crumbs={[{ label: "Checkout" }]} />
      <section className="py-10" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-wide">
          <h1 className="font-bold mb-3" style={{ fontFamily: "var(--font-heading)", color: "var(--color-charcoal)", fontSize: "clamp(1.75rem, 3vw, 2.375rem)" }}>
            Checkout
          </h1>
          <p className="mb-8 max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
            Every sheet is {UNIT_PRICE_TEXT}, in runs of {PACK_QTY}, with free delivery to any UK address. Nothing is printed or paid before
            you approve a free digital proof.
          </p>
          <CheckoutForm catalog={catalog()} />
        </div>
      </section>
    </>
  );
}
