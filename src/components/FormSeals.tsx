/**
 * Seals and payment marks that sit directly under every form's submit button
 * (owner, 2026-11-05). Each line is a fact stated elsewhere on the site: the
 * site and order form run over HTTPS with payment on PayPal's own checkout,
 * every order gets a free digital proof, UK delivery is free (owner, 2026-11-05),
 * and the satisfaction guarantee is the free reprint or refund for defects in
 * /returns-policy (terms §7).
 */
const CARDS: [string, string][] = [
  ["visa", "Visa"],
  ["mastercard", "Mastercard"],
  ["amex", "American Express"],
  ["discover", "Discover"],
  ["apple-pay", "Apple Pay"],
  ["google-pay", "Google Pay"],
];

const SEALS = [
  {
    label: "SSL Secure Checkout",
    path: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  },
  { label: "Satisfaction Guarantee", path: "M12 21s7-3.5 7-9V6l-7-3-7 3v6c0 5.5 7 9 7 9zM9 12l2 2 4-4" },
  { label: "Free Digital Proof", path: "M9 12l2 2 4-4M7 3h7l5 5v13H7z" },
  { label: "Free UK Delivery", path: "M3 7h11v9H3zM14 10h4l3 3v3h-7zM6 19a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" },
];

export default function FormSeals({ compact = false, footer = false }: { compact?: boolean; footer?: boolean }) {
  return (
    <div className={`form-seals ${compact ? "form-seals--compact" : ""} ${footer ? "form-seals--footer" : ""}`.replace(/\s+/g, " ").trim()}>
      <ul className="form-seals__list" aria-label="Ordering with The Wax Papers">
        {SEALS.map((seal) => (
          <li key={seal.label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={seal.path} />
            </svg>
            <span>{seal.label}</span>
          </li>
        ))}
      </ul>
      <div className="form-seals__pay">
        <span className="form-seals__pp">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badges/paypal.svg" alt="" width={20} height={20} loading="lazy" decoding="async" />
          We accept <b>PayPal</b>
        </span>
        <span className="form-seals__cards">
          <span className="form-seals__logos">
            {CARDS.map(([file, name]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={file} src={`/badges/${file}.svg`} alt={name} width={40} height={25} loading="lazy" decoding="async" />
            ))}
          </span>
          Pay by card through PayPal
        </span>
      </div>
    </div>
  );
}
