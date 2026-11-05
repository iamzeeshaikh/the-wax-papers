"use client";

/**
 * Reads the order number and payment method from the query string and clears
 * the cart. `part="ref"` renders the order number block, `part="pay"` the
 * chosen payment method's next step inside the steps list.
 */
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CART_KEY } from "./OrderBox";
import { PAYMENT_METHODS } from "@/lib/order";

export default function OrderConfirmed({ part }: { part: "ref" | "pay" }) {
  const params = useSearchParams();
  const [ref, setRef] = useState("");
  const raw = params.get("ref") || "";
  const method = PAYMENT_METHODS.find((m) => m.id === params.get("pay")) ?? PAYMENT_METHODS[0];

  useEffect(() => {
    if (/^[A-Z0-9-]{6,32}$/.test(raw)) setRef(raw);
    try { localStorage.removeItem(CART_KEY); } catch { /* ignore */ }
  }, [raw]);

  if (part === "pay") return <span data-pay>{method.detail}</span>;
  if (!ref) return null;
  return (
    <p className="order-ref" data-ref>
      <span>Your order number</span>
      <strong data-ref-value>{ref}</strong>
    </p>
  );
}
